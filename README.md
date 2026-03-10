# 🪞 ZaraForTugba — Sanal Kıyafet Deneme (AI VTON)

**Nano Banana Pro** destekli sanal kıyafet deneme uygulaması.  
Kendi fotoğrafını yükle, beğendiğin kıyafeti ekle, yapay zeka sana giydirsin!

---

## 🚀 Kurulum (3 adım)

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. API Key ayarla
cp config.example.ts config.ts
# config.ts dosyasını aç ve kendi Gemini API keyini yaz
# https://aistudio.google.com/app/apikey

# 3. Uygulamayı başlat
npx expo start -c
```

Terminalde çıkan QR kodu **Expo Go** uygulaması ile tara (iOS/Android).

---

## 📱 Özellikler

- 🪞 **Kabin** — İki fotoğraf yükle (sen + kıyafet) → Nano Banana Pro sana giydirir
- 🎨 **Resim** — Metinden görsel üret (Imagen 4.0)
- 🎬 **Video** — Yakında (Veo 3.1)

---

## 🤖 Kullanılan Modeller

| Model | Görev |
|-------|-------|
| `nano-banana-pro-preview` | Sanal kıyafet deneme (VTON) |
| `imagen-4.0-generate-001` | Metinden görsel üretme |

---

## 🛠 Tech Stack

- **React Native** (Expo SDK 54)
- **Expo Router** — Dosya tabanlı navigasyon
- **NativeWind** — Tailwind CSS
- **Google Generative AI** — Nano Banana Pro + Imagen 4
