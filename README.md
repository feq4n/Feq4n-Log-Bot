<div align="center">

# 🔱 REAPER

**Discord.js v14 tabanlı, çok amaçlı ve tamamen açık kaynaklı Discord botu.**

Moderasyon, loglama, müzik, eğlence, oyunlar, görsel üretim ve daha fazlasını
tek bir bot altında toplayan; kendi sunucunuza kolayca kurup özelleştirebileceğiniz
bir Discord.js projesi.

[![License](https://img.shields.io/badge/license-Feq4n--EAL-blueviolet?style=for-the-badge)](./LICENSE)
[![Discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.js.org)
[![Node.js](https://img.shields.io/badge/node-%3E%3D16.9.0-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Made by Feq4n](https://img.shields.io/badge/made%20by-Feq4n-orange?style=for-the-badge)](https://github.com/Feq4n)

</div>

---

## 📌 Proje Hakkında

REAPER, [**Feq4n**](https://github.com/Feq4n) tarafından geliştirilen ve
aktif olarak sürdürülen açık kaynaklı bir Discord botudur. Proje; sunucu
yönetimi, moderasyon, loglama ve eğlence gibi ihtiyaçları tek çatı altında
toplayarak hem klasik prefix komutları hem de slash komutları destekler.

Bu depo, botun tüm kaynak kodunu içerir ve kendi sunucunuz veya kendi
projeniz için temel olarak kullanılabilir.

## ✨ Özellikler

| Özellik              | Durum |
| --------------------- | :---: |
| Anti-Link             |  ✅   |
| Anti-Words            |  ✅   |
| Otomatik Rol          |  ✅   |
| Özel Prefix           |  ✅   |
| Kalıcı Veritabanı      |  ✅   |
| Karşılama / Ayrılma Mesajları | ✅ |
| Loglama Sistemi       |  ✅   |
| Öneri Sistemi         |  ✅   |
| Slash Komutlar        |  ✅   |
| Rep (İtibar) Sistemi   |  ✅   |
| Müzik Sistemi         |  ✅   |

<details>
<summary><b>Komut Kategorileri</b></summary>

| Kategori       | Açıklama                                          |
| -------------- | -------------------------------------------------- |
| Config         | Sunucu ayarları: anti-link, autorole, prefix, vb.   |
| Mod             | Ban, kick, mute, softban gibi moderasyon araçları   |
| Info            | Bot, sunucu ve kullanıcı bilgileri, yardım menüsü   |
| Utility         | Rol/kanal yönetimi, çeviri, hava durumu, anket vb.  |
| Fun             | 8ball, meme, roast, hug gibi eğlence komutları      |
| Image           | Görsel/meme üretim komutları                       |
| Activities      | Discord aktiviteleri (oyun, sohbet vb.)             |
| Games           | Sunucu içi mini oyunlar                             |
| Owner           | Yalnızca bot sahibine özel yönetim komutları        |
| NSFW            | Yetişkin içerik komutları (yalnızca işaretli kanallarda) |
| Music (Slash)   | Müzik çalma, filtre ve kuyruk yönetimi              |

</details>

## 🧰 Gereksinimler

- **Node.js** `>= 16.9.0` ve **npm** `>= 7.20.0`
- Discord Developer Portal'da botunuz için:
  - `applications.commands` scope'u (slash komutlar için)
  - `MESSAGE_CONTENT` ve `GUILD_MEMBERS` intent'leri (`GUILD_PRESENCES` opsiyoneldir)
- Temel düzeyde JavaScript / Discord.js bilgisi

## 🚀 Kurulum

1. **Depoyu fork'layın ve klonlayın**
   ```bash
   git clone https://github.com/Feq4n/Feq4n-Log-Bot.git
   cd Feq4n-Log-Bot
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   ```

3. **`config.json` dosyasını doldurun**
   ```json
   {
     "OWNER_ID": "Discord kullanıcı ID'niz",
     "BOT_TOKEN": "Discord bot token'ınız",
     "tenorAPI": "Tenor API anahtarınız (opsiyonel, gif komutları için)",
     "DEFAULT_PREFIX": "!",
     "mongoPass": "MongoDB bağlantı bilgisi (kullanılıyorsa)",
     "ERROR_LOGS_CHANNEL": "Hata loglarının düşeceği kanal ID'si",
     "YT_COOKIE": "YouTube cookie (müzik sistemi için, opsiyonel)"
   }
   ```
   > ⚠️ `config.json` dosyasını **asla** herkese açık bir şekilde paylaşmayın
   > veya GitHub'a gerçek token'larınızla birlikte push etmeyin.

4. **Botu başlatın**
   ```bash
   npm start
   ```

## 🤝 Katkıda Bulunma

Projeye katkı sağlamak isterseniz lütfen [`CONTRIBUTING.md`](./CONTRIBUTING.md)
dosyasındaki adımları takip edin. Yeni özellik/komut önerileriniz için
[Discussions](https://github.com/Feq4n/Feq4n-Log-Bot/discussions) sekmesini
kullanabilirsiniz.

## 🔒 Güvenlik

Bir güvenlik açığı bulduysanız lütfen doğrudan issue açmak yerine
[`SECURITY.md`](./SECURITY.md) dosyasında belirtilen süreci izleyin.

## 📄 Lisans

Bu proje **Feq4n-Log-Bot Enhanced Attribution License** ile lisanslanmıştır.
Projeyi kullanmak, çoğaltmak, değiştirmek veya dağıtmak serbesttir; ancak
her koşulda **orijinal geliştiricinin ([Feq4n](https://github.com/Feq4n))
açıkça belirtilmesi zorunludur**. Detaylar için [`LICENSE`](./LICENSE)
dosyasına bakınız.

---

<div align="center">

Geliştirici: **[Feq4n](https://github.com/Feq4n)**

</div>
