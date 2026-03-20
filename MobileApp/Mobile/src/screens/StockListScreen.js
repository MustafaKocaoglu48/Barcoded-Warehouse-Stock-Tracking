import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput, BackHandler } from 'react-native';
import { getProducts } from '../db/sqlite';
import { useIsFocused } from '@react-navigation/native';

export default function StockListScreen() {
    const isFocused = useIsFocused();
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');

    const loadData = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (isFocused) loadData();
    }, [isFocused]);

    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) || 
        p.barcode.includes(search)
    );

    const renderItem = ({ item }) => {
        const isCritical = item.stock <= item.min_stock;
        return (
            <View style={styles.card}>
                <View style={styles.cardInfo}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.barcode}>🏷️ {item.barcode} | {item.category}</Text>
                    <Text style={styles.price}>Fiyat: {item.sell_price} ₺</Text>
                </View>
                <View style={[styles.stockBadge, { backgroundColor: isCritical ? '#F44336' : '#4CAF50' }]}>
                    <Text style={styles.stockText}>{item.stock} Adet</Text>
                    {isCritical && <Text style={styles.criticalText}>Kritik!</Text>}
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <TextInput 
                style={styles.searchInput} 
                placeholder="Barkod veya Ürün Adı Ara..." 
                placeholderTextColor="#aaa"
                value={search}
                onChangeText={setSearch}
            />

            <FlatList 
                data={filtered}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                ListEmptyComponent={<Text style={styles.empty}>Mevcut stok bulunamadı.</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212', padding: 16 },
    searchInput: { backgroundColor: '#1e1e1e', color: '#fff', padding: 12, borderRadius: 8, marginBottom: 15, fontSize: 16 },
    card: { backgroundColor: '#1e1e1e', padding: 16, borderRadius: 10, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cardInfo: { flex: 1 },
    name: { color: '#ffffff', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
    barcode: { color: '#aaaaaa', fontSize: 13, marginBottom: 5 },
    price: { color: '#4CAF50', fontSize: 15, fontWeight: 'bold' },
    stockBadge: { padding: 10, borderRadius: 8, alignItems: 'center', justifyContent: 'center', minWidth: 80 },
    stockText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    criticalText: { color: '#fff', fontSize: 10, marginTop: 3, fontWeight: 'bold' },
    empty: { color: '#888', textAlign: 'center', marginTop: 50, fontSize: 16 }
});
