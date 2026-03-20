# Mobil Barkod ile Stok Takip Uygulaması

Bu proje "Clean Architecture" mantığına göre yazılmış bir Node.js (Express + SQLite) Backend ve React Native (Expo SDK 50) Mobil Uygulamayı (Offline-first) içerir.

## Dosya Yapısı
Projeler bilgisayarınızdaki bu klasör altında oluşturulmuştur:
- \`Backend/\`: Node.js, Express, SQLite arka yüz yazılımları. Katmanlı mimari (Repository/Service/Controller).
- \`Mobile/\`: React Native tabanlı, Expo Camera okuyuculu ve yerleşik \`expo-sqlite\` tabanlı Offline-First mobil uygulama.

---

## 1. Backend Kurulumu
Backend, basit olduğu için ekstra kurulum sunucusu gerektirmez ve doğrudan çalışır.

### Kurulum:
1. Terminalde \`Backend/\` klasörüne gidin:
   \`\`\`bash
   cd Backend
   npm install
   \`\`\`

### Çalıştırma:
   \`\`\`bash
   npm run dev
   \`\`\`
*(Sunucu 3000 portunda ve veritabanı \`database.sqlite\` olarak klasörün dışında oluşacaktır)*

---

## 2. Mobil Uygulama Kurulumu (Offline-First)
Mobil uygulama çevrimdışı öncelikli olacak şekilde tasarlandı. Barkodlar SQLite ile telefon hafızasına kaydedilir.

### Kurulum:
1. Terminalde \`Mobile/\` klasörüne gidin:
   \`\`\`bash
   cd Mobile
   npm install
   \`\`\`

### Çalıştırma:
   \`\`\`bash
   npx expo start
   \`\`\`
*(Mobil cihazınıza 'Expo Go' uygulamasını indirin ve terminalde çıkan QR kodu okutarak uygulamayı telefonunuzda test edin)*

### Nasıl Build Alınır? (.apk / .aab)
Mobil uygulamayı doğrudan Android cihazlara APK olarak kurmak isterseniz Expo EAS build kullanılmalıdır:
1. EAS CLI kurulumu yapın: \`npm install -g eas-cli\`
2. Projeye giriş yapın: \`eas login\`
3. Android APK derleme: \`eas build -p android --profile preview\`

---

## Örnek Test Verisi

Backend'i başlattıktan sonra Postman veya cURL üzerinden şu şekilde test ürünü ekleyebilirsiniz:

\`\`\`bash
curl -X POST http://localhost:3000/api/products \
     -H "Content-Type: application/json" \
     -d '{
       "barcode": "8690624200672",
       "name": "Coca Cola 1L",
       "category": "İçecekler",
       "stock": 100,
       "buy_price": 10.5,
       "sell_price": 20.0,
       "min_stock": 10
     }'
\`\`\`

> Not: Mobil uygulama kendi yerleşik veritabanında (Offline-First) tuttuğu için anında kamera okumasına başlayabilirsiniz, backend ile daha sonra senkronize etme opsiyonu arayüze eklenmiştir.
