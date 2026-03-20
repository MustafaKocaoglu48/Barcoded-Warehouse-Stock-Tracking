import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, Dimensions, Alert, Modal, TouchableOpacity } from 'react-native';
import { Camera, CameraView, useCameraPermissions } from 'expo-camera';
import { getProductByBarcode, insertTransaction } from '../db/sqlite';

const { width } = Dimensions.get('window');

export default function ScannerScreen({ navigation }) {
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [scannedData, setScannedData] = useState(null);
    const [product, setProduct] = useState(null);

    if (!permission) return <View />;

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={{ textAlign: 'center', color: '#fff' }}>Kamera izni gerekiyor</Text>
                <Button onPress={requestPermission} title="İzin Ver" />
            </View>
        );
    }

    const handleBarCodeScanned = async ({ type, data }) => {
        setScanned(true);
        setScannedData(data);
        const prod = await getProductByBarcode(data);
        if (prod) {
            setProduct(prod);
            setModalVisible(true);
        } else {
            Alert.alert("Bulunamadı", "Bu barkod sistemde yok. Yeni eklemek ister misiniz?", [
                { text: 'Hayır', onPress: () => setScanned(false) },
                { text: 'Evet', onPress: () => {
                    setModalVisible(false);
                    navigation.navigate('AddProduct', { barcode: data });
                }}
            ]);
        }
    };

    const processTx = async (type) => {
        try {
            await insertTransaction({ barcode: scannedData, type, quantity: 1 });
            Alert.alert("Başarılı", `Stok ${type === 'IN' ? 'Girişi' : 'Çıkışı'} Yapıldı!`);
        } catch (error) {
            Alert.alert("Hata", error.message);
        }
        setModalVisible(false);
        setTimeout(() => setScanned(false), 2000);
    };

    return (
        <View style={styles.container}>
            <CameraView 
                style={StyleSheet.absoluteFillObject}
                facing="back"
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                barcodeScannerSettings={{
                    barcodeTypes: ['ean13', 'qr', 'code128', 'ean8', 'upc_e'],
                }}
            />
            {scanned && <Button title={'Tekrar Okumak İçin Dokun'} onPress={() => setScanned(false)} />}
            
            <View style={styles.overlay}>
                <View style={styles.scanBrackets} />
            </View>

            <Modal visible={modalVisible} transparent animationType="slide">
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{product?.name}</Text>
                        <Text style={styles.modalSubtitle}>Mevcut Stok: {product?.stock}</Text>
                        
                        <View style={styles.modalButtons}>
                            <TouchableOpacity style={[styles.btn, { backgroundColor: '#4CAF50' }]} onPress={() => processTx('IN')}>
                                <Text style={styles.btnText}>+ Stok Girişi</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.btn, { backgroundColor: '#F44336' }]} onPress={() => processTx('OUT')}>
                                <Text style={styles.btnText}>- Stok Çıkışı</Text>
                            </TouchableOpacity>
                        </View>
                        <Button title="İptal" color="#888" onPress={() => { setModalVisible(false); setScanned(false); }} />
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000' },
    overlay: { flex: 1, backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center' },
    scanBrackets: { width: 250, height: 150, borderWidth: 2, borderColor: '#4CAF50', borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.1)' },
    modalContainer: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' },
    modalContent: { backgroundColor: '#1e1e1e', padding: 24, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
    modalTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
    modalSubtitle: { color: '#ccc', fontSize: 16, marginBottom: 20 },
    modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
    btn: { flex: 1, padding: 15, borderRadius: 10, marginHorizontal: 5, alignItems: 'center' },
    btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
