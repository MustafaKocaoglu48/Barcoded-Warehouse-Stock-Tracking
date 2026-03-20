import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';

import { initDB } from './src/db/sqlite';
import HomeScreen from './src/screens/HomeScreen';
import ScannerScreen from './src/screens/ScannerScreen';
import AddProductScreen from './src/screens/AddProductScreen';
import StockListScreen from './src/screens/StockListScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    initDB().then(() => console.log('Local DB initialized'))
            .catch(err => console.error('Local DB error:', err));
  }, []);

  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#1e1e1e" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1e1e1e' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
        initialRouteName="Home"
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Ana Menü' }} />
        <Stack.Screen name="Scanner" component={ScannerScreen} options={{ title: 'Barkod Okuyucu' }} />
        <Stack.Screen name="AddProduct" component={AddProductScreen} options={{ title: 'Yeni Ürün Ekle' }} />
        <Stack.Screen name="StockList" component={StockListScreen} options={{ title: 'Stok Listesi' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
