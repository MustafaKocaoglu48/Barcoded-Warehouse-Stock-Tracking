@echo off
color 0A
title Stok Takip Mobil Uygulaması (SDK 54)
echo =======================================================
echo     Telefonunuz Icin Ozel Expo Sunucusu Baslatiliyor
echo =======================================================
echo.
echo Sizin Bilgisayarinizdaki Node Sürümü Atlanip, Projeye Ozel Yuklenen Node 20 Kullaniliyor...

cd /d "%~dp0"
set PATH=%~dp0node-v22.14.0-win-x64;%PATH%

node -v
echo.
echo Baglanti Bekleniyor... Acilan QR Kodu Telefondan Okutun.
echo.

npx expo start --clear
