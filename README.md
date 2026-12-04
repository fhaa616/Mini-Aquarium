Langsung pakai **`README.md`** bersih di bawah ini. Seluruh bagian Web Audio API / audio sintetis sudah dihapus dan disesuaikan hanya untuk pemutaran **BGM lokal** (`./assets/audio/bgm.mp3`) serta slot *voice line* opsional:

```markdown
# 🐋 ABYDOS // Marine Gallery L2D — Takanashi Hoshino

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5 Audio](https://img.shields.io/badge/HTML5_Audio-BGM_Ready-38BDF8?style=for-the-badge)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-10B981?style=for-the-badge)

> *"Uhe~ tenang banget suasananya di depan kaca akuarium... Jangan dipaksain terus ngodingnya, duduk santai bentar di sini, Sensei~"*  
> — **Takanashi Hoshino**, Abydos Foreclosure Task Force

**ABYDOS // Marine Gallery L2D** adalah web interaktif bertema *Memorial Lobby (Live2D)* **Takanashi Hoshino** dari *Blue Archive*. Dibangun murni menggunakan **HTML, CSS, dan Vanilla JavaScript** tanpa framework atau library eksternal, proyek ini menghadirkan simulasi dinding kaca akuarium raksasa lengkap dengan 9 paus ikonik Abydos, pemutar musik latar lokal, dan efek kedalaman *parallax*.

---

## ✨ Fitur Utama

### 🎀 Pos Pengamatan Takanashi Hoshino
* **Interaksi Headpat & Ekspresi Dinamis:** Klik atau tap Hoshino untuk memberi *headpat*, memicu animasi *squish*, perubahan ekspresi (`idle`, `happy`, `uhe~`, `surprised`, `sleep`), serta dialog acak.
* **Sistem Auto-Sleep (10 Detik):** Jika dibiarkan tanpa interaksi selama 10 detik, Hoshino akan tertidur (`Zzz...`) dan volume BGM otomatis mengecil agar suasana makin tenang. Ketuk kaca, beri pakan, atau sentuh Hoshino untuk membangunkannya.
* **Reaksi Pengamat Otomatis:** Hoshino akan mencondongkan badan ke arah kaca saat kamu menjatuhkan pelet pakan atau saat paus berbalik arah di dekatnya.

### 🌊 Ekosistem Akuarium & 9 Paus Tetap Abydos
* **Beri Makan Paus (Tap Air):** Klik di mana saja pada area air untuk menjatuhkan pelet pakan. Paus terdekat akan berenang mengejar pelet, memakannya dengan efek hati (`♥`), dan menambah skor `PAKAN`.
* **Ketuk Kaca & Siluet Raksasa:** Gunakan panel kontrol bawah untuk mengetuk kaca (membuat seluruh paus kaget dan berenang cepat) atau memanggil siluet paus raksasa yang melintas di balik kabut biru.
* **Anti-Tumpuk & Dua Lapisan Kedalaman:** Kesembilan paus dibagi ke lapisan depan (*front*) dan belakang (*back*) dengan algoritma *soft-separation* agar berenang menyebar secara natural.

### 🎵 Pemutar BGM Lokal & Kontrol Mute
* **Integrasi HTML5 Audio (`./assets/audio/bgm.mp3`):** Musik latar otomatis mulai diputar saat interaksi pertama di halaman, dilengkapi tombol mute/unmute (`🔊` / `🔇`) di header yang menyimpan preferensi pengguna ke `localStorage`.
* **Auto-Pause Saat Tab Disembunyikan:** Pemutaran audio otomatis dijeda ketika tab browser berpindah agar hemat baterai di HP.

### 📱 Parallax 2.5D & Responsif Desktop–Mobile
* **Mouse & Gyroscope Parallax:** Lapisan cahaya permukaan (*caustics*), siluet raksasa, paus, dan gelembung bergerak dinamis mengikuti kursor mouse di PC atau kemiringan HP (*gyroscope*).
* **Layout Adaptif:**
  * **Desktop:** Tampilan *side-by-side* — Dek observasi Hoshino di kiri, dinding kaca akuarium di kanan.
  * **Mobile (`≤ 768px`):** Akuarium di atas dan panel Hoshino bertransformasi menjadi kartu *bust-up* ala **MomoTalk** di bawah.

---

## 🐳 Daftar 9 Paus Abydos (Bisa Diklik!)

Setiap paus di dalam tangki memiliki profil, partikel, dan animasi reaksi unik saat kamu mengklik atau mengetuknya langsung:

| Karakter Paus | Simbol | Reaksi Spesifik Saat Diklik |
| :--- | :---: | :--- |
| **Paus Shiroko** | `❄` | Berputar 360° dengan tenang di dalam air. |
| **Paus Ayane** | `✦` | Kacamata merah berkilat sambil mengawasi anggaran. |
| **Paus Serika** | `!` | Kaget, berbalik arah seketika, dan kabur ngebut (*speed boost*). |
| **Paus Nonomi** | `♥` | Bergoyang ramah memancarkan aura hangat. |
| **Paus Yume (Arwah)** | `✧` | Berkedip transparan memancarkan partikel arwah warna *mint*. |
| **Paus Berkacamata** | `✦` | Bergoyang pamer gaya dengan kacamata biru. |
| **Paus Mungil** | `○` | Melompat kaget dengan ekspresi lincah. |
| **Paus Pink** | `♥` | Bergoyang manja memancarkan partikel hati. |
| **Paus Royal** | `♛` | Berputar anggun layaknya bangsawan laut bertopi. |

---

## 📂 Struktur Folder Proyek

Pastikan struktur direktori dan nama file aset sesuai agar gambar dan BGM termuat sempurna:

```text
abydos-marine-gallery/
├── index.html               # Struktur utama stage akuarium, HUD & MomoTalk panel
├── style.css                # Styling L2D, keyframes animasi, parallax & layout responsif
├── app.js                   # Engine renang paus, pemutar BGM lokal, parallax & interaksi
├── README.md                # Dokumentasi proyek
└── assets/
    ├── Hoshino_00.png       # Ekspresi Idle (Default)
    ├── Hoshino_01.png       # Ekspresi Happy / Senyum
    ├── Hoshino_03.png       # Ekspresi Uhe~
    ├── Hoshino_11.png       # Ekspresi Sleep / Tertidur
    ├── Hoshino_12.png       # Ekspresi Surprised / Kaget
    └── audio/
        └── bgm.mp3          # Musik latar lokal galeri akuarium

```

---

## 🚀 Cara Menjalankan Proyek

Jalankan proyek melalui server lokal (*local HTTP server*) agar pemuatan aset gambar, BGM lokal, dan sensor perangkat berjalan optimal:

### Opsi 1: Menggunakan VS Code Live Server (Paling Praktis)

1. Buka folder proyek ini di **Visual Studio Code**.
2. Install ekstensi **Live Server** (oleh Ritwick Dey).
3. Klik kanan pada file `index.html`, lalu pilih **Open with Live Server**.

### Opsi 2: Menggunakan Python

Buka terminal di dalam folder root proyek, lalu jalankan:

```bash
python -m http.server 8080

```

Buka browser dan akses `http://localhost:8080`.

### Opsi 3: Menggunakan Node.js (`npx`)

```bash
npx serve .

```

> **Catatan:** Klik atau tap di mana saja pada halaman saat pertama kali dibuka untuk memulai pemutaran BGM lokal dan mengaktifkan izin sensor *gyroscope* pada perangkat iOS.

---

## 🎵 Kustomisasi BGM & Voice Line Lokal

Kamu bisa mengganti musik latar atau menambahkan *voice line* Hoshino pada objek `LOCAL_AUDIO` di `app.js`:

1. **Mengganti BGM:** Simpan file MP3 favoritmu dengan nama `bgm.mp3` di dalam folder `assets/audio/`.
2. **Menambahkan Voice Line Hoshino:** Letakkan file audio di `assets/audio/` lalu daftarkan path-nya di `app.js`:
```javascript
const LOCAL_AUDIO = {
  bgm: './assets/audio/bgm.mp3',
  headpat: './assets/audio/hoshino_headpat.mp3',
  uhe: './assets/audio/hoshino_uhe.mp3',
};

```



---

## 🛠️ Teknologi yang Digunakan

* **HTML5** — Struktur semantik HUD, *layered stage*, elemen `<audio>`, dan aksesibilitas (`ARIA`).
* **CSS3** — CSS Custom Properties (`--px`, `--py`), Grid & Flexbox adaptif, `@keyframes` animasi air, serta dukungan `prefers-reduced-motion`.
* **JavaScript (ES6+)** — `requestAnimationFrame` *physics loop*, *SVG inline rendering*, `localStorage` *state persistence*, dan `DeviceOrientationEvent`.

---

## 📜 Kredit & Lisensi

* Karakter **Takanashi Hoshino** dan elemen dunia **Abydos High School** merupakan hak cipta dari **NEXON Games & Yostar** (*Blue Archive*).
* Proyek ini dibuat sebagai karya penggemar (*fan-project*) non-komersial untuk eksplorasi desain antarmuka interaktif berbasis web.

```

```