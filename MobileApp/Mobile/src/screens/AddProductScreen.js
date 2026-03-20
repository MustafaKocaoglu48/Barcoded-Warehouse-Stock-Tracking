import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { insertProduct } from '../db/sqlite';

export default function AddProductScreen({ navigation, route }) {
    const defaultBarcode = route?.params?.barcode || '';
    
    // State
    const [barcode, setBarcode] = useState(defaultBarcode);
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [stock, setStock] = useState('0');
    const [buyPrice, setBuyPrice] = useState('0');
    const [sellPrice, setSellPrice] = useState('0');

    const handleSave = async () => {
        if (!barcode || !name) {
            Alert.alert("Eksik Bilgi", "Lütfen barkod ve ürün adını giriniz.");
            return;
        }

        try {
            await insertProduct({
                barcode,
                name,
                category,
                stock: parseInt(stock, 10),
                buy_price: parseFloat(buyPrice),
                sell_price: parseFloat(sellPrice),
                min_stock: 5
            });
            Alert.alert("Başarılı", "Ürün başarıyla kaydedildi!", [
                { text: "Tamam", onPress: () => navigation.goBack() }
            ]);
        } catch (error) {
            Alert.alert("Hata", "Bu barkod zaten kayıtlı olabilir. " + error.message);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.label}>Barkod No</Text>
            <TextInput style={styles.input} placeholderTextColor="#aaa" placeholder="Okutun veya Yazın" value={barcode} onChangeText={setBarcode} keyboardType="numeric" />

            <Text style={styles.label}>Ürün Adı</Text>
            <TextInput style={styles.input} placeholderTextColor="#aaa" placeholder="Örn: Coca Cola 1L" value={name} onChangeText={setName} />

            <Text style={styles.label}>Kategori</Text>
            <TextInput style={styles.input} placeholderTextColor="#aaa" placeholder="Örn: İçecekler" value={category} onChangeText={setCategory} />

            <View style={styles.row}>
                <View style={styles.halfWidth}>
                    <Text style={styles.label}>Başlangıç Stoğu</Text>
                    <TextInput style={styles.input} placeholderTextColor="#aaa" value={stock} onChangeText={setStock} keyboardType="numeric" />
                </View>
                <View style={styles.halfWidth}>
                    <Text style={styles.label}>Alış Fiyatı (₺)</Text>
                    <TextInput style={styles.input} placeholderTextColor="#aaa" value={buyPrice} onChangeText={setBuyPrice} keyboardType="numeric" />
                </View>
            </View>

            <Text style={styles.label}>Satış Fiyatı (₺)</Text>
            <TextInput style={styles.input} placeholderTextColor="#aaa" value={sellPrice} onChangeText={setSellPrice} keyboardType="numeric" />

            <TouchableOpacity style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>Ürünü Kaydet</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212', padding: 16 },
    label: { color: '#ffffff', fontSize: 16, marginBottom: 5, fontWeight: 'bold' },
    input: { backgroundColor: '#1e1e1e', color: '#fff', padding: 12, borderRadius: 8, marginBottom: 15, fontSize: 16 },
    row: { flexDirection: 'row', justifyContent: 'space-between' },
    halfWidth: { width: '48%' },
    button: { backgroundColor: '#2196F3', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 10, marginBottom: 30 },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
