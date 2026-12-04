🐋 ABYDOS // Marine Gallery L2D

Interactive Web Memorial Lobby — Takanashi Hoshino

“Uhe~ tenang banget suasananya di depan kaca akuarium... Jangan dipaksain terus ngodingnya, duduk santai bentar di sini, Sensei~”

📖 Tentang Proyek

ABYDOS // Marine Gallery L2D adalah simulasi web interaktif yang terinspirasi dari Memorial Lobby (Live2D) Takanashi Hoshino dari game Blue Archive. Dibangun 100% menggunakan HTML, CSS, dan Vanilla JavaScript tanpa framework eksternal, proyek ini menghadirkan dinding kaca akuarium raksasa yang hidup dengan fisika renang paus, ekspresi karakter yang responsif, musik latar lokal, serta efek kedalaman parallax 2.5D.

✨ Fitur Utama

Fitur

Deskripsi

🎀 Interaksi Hoshino

Klik/tap Hoshino untuk memberi headpat dengan animasi squish, 5 ekspresi wajah dinamis (idle, happy, uhe~, surprised, sleep), dan dialog acak.

💤 Sistem Auto-Sleep

Hoshino akan tertidur (Zzz...) jika dibiarkan selama 10 detik dan volume BGM otomatis mengecil. Ketuk kaca atau beri pakan untuk membangunkannya.

🐟 Pemberian Pakan & Fisika

Tap di area air mana saja untuk menjatuhkan pelet. Paus terdekat akan mengejar pelet, memakannya dengan efek hati (♥), dan menambah skor PAKAN.

🌊 Kaca & Siluet Raksasa

Ketuk kaca untuk membuat seluruh paus kaget dan melesat cepat, atau panggil siluet paus raksasa di balik kabut biru akuarium.

🧭 Parallax 2.5D

Lapisan cahaya air (caustics), siluet, paus, dan gelembung bergerak mengikuti kursor mouse (PC) maupun sensor kemiringan gyroscope (HP).

📱 Adaptif Desktop & Mobile

Tampilan side-by-side di PC, dan otomatis berubah menjadi kartu bust-up ala MomoTalk di layar HP (≤ 768px).

🐳 Ensiklopedia 9 Paus Abydos

Setiap paus di dalam tangki memiliki sistem anti-tumpuk (soft-separation) dan dapat diklik langsung untuk memicu reaksi unik:

Karakter Paus

Partikel

Reaksi Spesifik Saat Diklik

Paus Shiroko

❄

Berputar 360° dengan tenang di dalam air.

Paus Ayane

✦

Kacamata merah berkilat sambil mengawasi anggaran.

Paus Serika

!

Kaget, berbalik arah seketika, dan kabur ngebut (speed boost).

Paus Nonomi

♥

Bergoyang ramah memancarkan aura hangat.

Paus Yume (Arwah)

✧

Berkedip transparan memancarkan partikel arwah warna mint.

Paus Berkacamata

✦

Bergoyang pamer gaya dengan kacamata biru.

Paus Mungil

○

Melompat kaget dengan gerakan lincah.

Paus Pink

♥

Bergoyang manja memancarkan partikel hati.

Paus Royal

♛

Berputar anggun layaknya bangsawan laut bertopi.

📂 Struktur Direktori

Pastikan susunan folder dan nama file aset sesuai agar gambar preview, ekspresi Hoshino, dan BGM termuat sempurna:

abydos-marine-gallery/
├── index.html               # Struktur stage akuarium, HUD & MomoTalk card
├── style.css                # Styling L2D, keyframes air, parallax & layout responsif
├── app.js                   # Engine renang paus, BGM lokal, parallax & interaksi
├── README.md                # Dokumentasi proyek
└── assets/
    ├── preview.png          # Screenshot tampilan web untuk preview README
    ├── Hoshino_00.png       # Ekspresi Idle (Default)
    ├── Hoshino_01.png       # Ekspresi Happy / Senyum
    ├── Hoshino_03.png       # Ekspresi Uhe~
    ├── Hoshino_11.png       # Ekspresi Sleep / Tertidur
    ├── Hoshino_12.png       # Ekspresi Surprised / Kaget
    └── audio/
        └── bgm.mp3          # Musik latar lokal galeri akuarium


🚀 Cara Menjalankan

Jalankan proyek menggunakan server lokal (local HTTP server) agar pemuatan aset gambar, audio BGM, dan sensor gyroscope berjalan lancar:

Via VS Code Live Server (Rekomendasi):
Buka folder proyek di VS Code ➔ klik kanan index.html ➔ pilih Open with Live Server.

Via Python:

python -m http.server 8080


Lalu buka http://localhost:8080 di browser.

Via Node.js:

npx serve .


Catatan: Lakukan satu kali klik/tap di mana saja pada halaman saat pertama dibuka untuk memulai pemutaran BGM lokal dan mengaktifkan izin gyroscope di iOS.

🎵 Kustomisasi Audio Lokal

Untuk mengganti musik latar atau menambahkan voice line Hoshino, letakkan file audio di dalam assets/audio/ dan daftarkan pada objek LOCAL_AUDIO di app.js:

const LOCAL_AUDIO = {
  bgm: './assets/audio/bgm.mp3',
  headpat: './assets/audio/hoshino_headpat.mp3',
  uhe: './assets/audio/hoshino_uhe.mp3',
};


📜 Kredit & Lisensi

Takanashi Hoshino dan seluruh elemen Abydos High School adalah hak cipta milik NEXON Games & Yostar (Blue Archive).

Dibuat sebagai fan-project non-komersial untuk eksplorasi desain antarmuka web interaktif.