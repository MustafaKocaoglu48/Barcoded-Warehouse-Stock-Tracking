import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Stok Takip Sistemi</Text>
                <Text style={styles.subtitle}>Kolay & Hızlı Yönetim</Text>
            </View>

            <View style={styles.grid}>
                <TouchableOpacity 
                    style={[styles.card, { backgroundColor: '#4CAF50' }]} 
                    onPress={() => navigation.navigate('Scanner')}
                >
                    <Text style={styles.cardIcon}>📸</Text>
                    <Text style={styles.cardTitle}>Barkod Oku</Text>
                    <Text style={styles.cardDesc}>Stok Giriş / Çıkış</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.card, { backgroundColor: '#2196F3' }]} 
                    onPress={() => navigation.navigate('AddProduct')}
                >
                    <Text style={styles.cardIcon}>➕</Text>
                    <Text style={styles.cardTitle}>Ürün Ekle</Text>
                    <Text style={styles.cardDesc}>Yeni Kayıt</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.card, { backgroundColor: '#FF9800' }]} 
                    onPress={() => navigation.navigate('StockList')}
                >
                    <Text style={styles.cardIcon}>📊</Text>
                    <Text style={styles.cardTitle}>Stok Listesi</Text>
                    <Text style={styles.cardDesc}>Mevcut Durum</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                    style={[styles.card, { backgroundColor: '#9C27B0' }]}
                    onPress={() => alert('Senkronizasyon (Internet Geldiğinde)')}
                >
                    <Text style={styles.cardIcon}>🔄</Text>
                    <Text style={styles.cardTitle}>Sunucuya Aktar</Text>
                    <Text style={styles.cardDesc}>Offline -> Online</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212', padding: 16 },
    header: { paddingVertical: 30, alignItems: 'center' },
    title: { color: '#ffffff', fontSize: 26, fontWeight: 'bold' },
    subtitle: { color: '#aaaaaa', fontSize: 16, marginTop: 5 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    card: { 
        width: (width - 48) / 2, 
        height: 160, 
        borderRadius: 15, 
        padding: 16, 
        marginBottom: 16, 
        alignItems: 'center', 
        justifyContent: 'center',
        elevation: 5
    },
    cardIcon: { fontSize: 40, marginBottom: 10 },
    cardTitle: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
    cardDesc: { color: '#e0e0e0', fontSize: 12, marginTop: 4 }
});
