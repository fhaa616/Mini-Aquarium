/* =========================================================
   1. KONFIGURASI ASET HOSHINO & 9 VARIASI PAUS ABYDOS
   ========================================================= */
const HOSHINO_SPRITES = {
  idle: './assets/Hoshino_00.png',
  happy: './assets/Hoshino_01.png',
  uhe: './assets/Hoshino_03.png',
  sleep: './assets/Hoshino_11.png',
  surprised: './assets/Hoshino_12.png',
};

const HOSHINO_QUOTES = [
  'Uhe~ tenang banget suasananya di depan kaca akuarium...',
  'Paus yang mirip Shiroko sama Serika lagi patroli di dalam air tuh~',
  'Eh, paus warna mint yang melayang transparan itu... mirip Yume-senpai ya~',
  'Jangan dipaksain terus ngodingnya, duduk santai bentar di sini~',
  'Paus berkacamata sama paus Nonomi akur banget berenangnya~ uhe~',
  'Makasih udah nemenin aku mantengin paus-paus ini, Sensei~',
];

const WHALE_TYPES = [
  'cool',
  'smol',
  'pink',
  'royal',
  'shiroko',
  'ayane',
  'serika',
  'nonomi',
  'yume',
];

const WHALE_SVGS = {
  // 1. Paus Kacamata & Ban Polkadot (Hoshino Swimsuit)
  cool: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 130" class="whale-svg whale-cool">
      <ellipse cx="44" cy="66" rx="14" ry="25" fill="#0284C7" stroke="#1E293B" stroke-width="2.5" />
      <path d="M 38 62 C 22 46, 10 42, 7 48 C 4 54, 15 61, 24 66 C 14 71, 5 78, 9 84 C 13 89, 24 80, 39 70 Z" fill="#5372AD" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M 38 66 C 38 35, 78 24, 128 26 C 168 28, 192 45, 192 68 C 192 91, 166 106, 120 106 C 74 106, 38 91, 38 66 Z" fill="url(#whalePeriwinkleGrad)" stroke="#1E293B" stroke-width="2.8" stroke-linejoin="round" />
      <path d="M 76 34 C 102 30, 134 31, 156 37" fill="none" stroke="#93C5FD" stroke-width="3.2" stroke-linecap="round" opacity="0.65" />
      <path d="M 44 79 C 76 87, 150 87, 190 77 C 185 95, 160 106, 120 106 C 78 106, 50 95, 44 79 Z" fill="url(#whaleBellyGrad)" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 45 41 C 55 42, 61 53, 61 66 C 61 79, 55 90, 45 91 C 38 91, 35 80, 35 66 C 35 52, 38 41, 45 41 Z" fill="#38BDF8" stroke="#1E293B" stroke-width="2.5" />
      <circle cx="46" cy="51" r="3.2" fill="#FFFFFF" />
      <circle cx="52" cy="64" r="3.5" fill="#FFFFFF" />
      <circle cx="45" cy="77" r="3.2" fill="#FFFFFF" />
      <path d="M 184 74 C 194 77, 199 84, 193 88 C 188 90, 181 85, 180 79 Z" fill="#5372AD" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round" />
      <g class="whale-glasses">
        <line x1="126" y1="43" x2="110" y2="39" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" />
        <line x1="126" y1="43" x2="110" y2="39" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" />
        <ellipse cx="138" cy="44" rx="12" ry="9" fill="#0284C7" stroke="#1E293B" stroke-width="4.5" />
        <ellipse cx="138" cy="44" rx="12" ry="9" fill="#0284C7" stroke="#FFFFFF" stroke-width="2.8" />
        <line x1="132" y1="40" x2="137" y2="47" stroke="#BAE6FD" stroke-width="2" stroke-linecap="round" />
        <path d="M 150 44 Q 155 41 160 44" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" />
        <path d="M 150 44 Q 155 41 160 44" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" />
        <ellipse cx="172" cy="45" rx="12.5" ry="9.5" fill="#0284C7" stroke="#1E293B" stroke-width="4.5" />
        <ellipse cx="172" cy="45" rx="12.5" ry="9.5" fill="#0284C7" stroke="#FFFFFF" stroke-width="2.8" />
        <line x1="166" y1="41" x2="171" y2="48" stroke="#BAE6FD" stroke-width="2" stroke-linecap="round" />
      </g>
      <rect x="133" y="61" width="13" height="4.8" rx="2.4" fill="#1E293B" />
      <rect x="167" y="62" width="13" height="4.8" rx="2.4" fill="#1E293B" />
      <path d="M 149 69 Q 153.5 74.5 157.5 69.5 Q 161.5 74.5 166 69" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" />
      <path d="M 110 77 C 101 94, 84 99, 80 93 C 76 87, 88 76, 99 73 Z" fill="#6282BE" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" />
    </svg>
  `,

  // 2. Paus Peluk Kecil
  smol: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 185 120" class="whale-svg whale-smol">
      <path d="M 32 58 C 17 44, 6 40, 3 46 C 1 51, 11 58, 19 62 C 10 67, 2 74, 5 79 C 9 84, 19 76, 33 66 Z" fill="#5372AD" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 30 62 C 30 33, 68 22, 116 24 C 154 26, 176 42, 176 64 C 176 85, 152 99, 108 99 C 64 99, 30 85, 30 62 Z" fill="url(#whalePeriwinkleGrad)" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M 36 74 C 66 82, 136 82, 174 72 C 170 89, 146 99, 108 99 C 68 99, 42 89, 36 74 Z" fill="url(#whaleBellyGrad)" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M 168 69 C 177 72, 182 78, 176 82 C 171 84, 165 79, 164 74 Z" fill="#5372AD" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round" />
      <rect x="120" y="55" width="12" height="4.5" rx="2.2" fill="#1E293B" />
      <rect x="152" y="56" width="12" height="4.5" rx="2.2" fill="#1E293B" />
      <path d="M 135 63 Q 139 68 143 63.5 Q 147 68 151 63" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 98 72 C 90 88, 74 92, 70 87 C 67 82, 78 71, 88 68 Z" fill="#6282BE" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
    </svg>
  `,

  // 3. Paus Pink Sakura
  pink: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 125" class="whale-svg whale-pink">
      <path d="M 32 60 C 17 46, 6 42, 3 48 C 1 53, 11 60, 19 64 C 10 69, 2 76, 5 81 C 9 86, 19 78, 33 68 Z" fill="#DB2777" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 30 64 C 30 35, 70 24, 118 26 C 156 28, 178 44, 178 66 C 178 87, 154 101, 110 101 C 66 101, 30 87, 30 64 Z" fill="url(#whalePinkGrad)" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M 36 76 C 66 84, 138 84, 176 74 C 172 91, 148 101, 110 101 C 70 101, 42 91, 36 76 Z" fill="#FFF1F2" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round" />
      <ellipse cx="122" cy="27" rx="14" ry="4.5" transform="rotate(-10 122 27)" fill="none" stroke="#38BDF8" stroke-width="3" />
      <path d="M 170 71 C 179 74, 184 80, 178 84 C 173 86, 167 81, 166 76 Z" fill="#DB2777" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round" />
      <rect x="122" y="57" width="12" height="4.5" rx="2.2" fill="#1E293B" />
      <rect x="154" y="58" width="12" height="4.5" rx="2.2" fill="#1E293B" />
      <ellipse cx="116" cy="65" rx="5" ry="2.6" fill="#F43F5E" opacity="0.55" />
      <path d="M 137 65 Q 141 70 145 65.5 Q 149 70 153 65" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 100 74 C 92 90, 76 94, 72 89 C 69 84, 80 73, 90 70 Z" fill="#F472B6" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
    </svg>
  `,

  // 4. Paus Pelaut Abydos
  royal: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 135" class="whale-svg whale-royal">
      <path d="M 118 24 Q 112 10 104 14 M 122 24 Q 128 10 136 14" fill="none" stroke="#BAE6FD" stroke-width="2.6" stroke-linecap="round" />
      <path d="M 34 68 C 19 54, 8 50, 5 56 C 3 61, 13 68, 21 72 C 12 77, 4 84, 7 89 C 11 94, 21 86, 35 76 Z" fill="#1E40AF" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 32 72 C 32 42, 72 31, 122 33 C 160 35, 184 51, 184 74 C 184 96, 158 110, 114 110 C 70 110, 32 96, 32 72 Z" fill="url(#whaleRoyalGrad)" stroke="#1E293B" stroke-width="2.7" stroke-linejoin="round" />
      <path d="M 38 85 C 68 93, 142 93, 182 83 C 178 100, 154 110, 114 110 C 74 110, 44 100, 38 85 Z" fill="url(#whaleBellyGrad)" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
      <g transform="rotate(8 142 34)">
        <ellipse cx="142" cy="34" rx="16" ry="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2" />
        <rect x="131" y="27" width="22" height="6" rx="2" fill="#1E3A8A" />
      </g>
      <path d="M 176 80 C 185 83, 190 89, 184 93 C 179 95, 173 90, 172 85 Z" fill="#1E40AF" stroke="#1E293B" stroke-width="2.3" stroke-linejoin="round" />
      <rect x="126" y="66" width="12.5" height="4.6" rx="2.3" fill="#1E293B" />
      <rect x="158" y="67" width="12.5" height="4.6" rx="2.3" fill="#1E293B" />
      <path d="M 141 74 Q 145 79 149 74.5 Q 153 79 157 74" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 104 83 C 96 99, 80 103, 76 98 C 73 93, 84 82, 94 79 Z" fill="#3B6BC6" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
    </svg>
  `,

  // 5. Paus Sunaookami Shiroko
  shiroko: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 135" class="whale-svg whale-shiroko">
      <g transform="rotate(-6 135 16)">
        <ellipse cx="135" cy="16" rx="22" ry="5.5" fill="none" stroke="#38BDF8" stroke-width="3.2" />
        <ellipse cx="135" cy="16" rx="13" ry="3" fill="none" stroke="#BAE6FD" stroke-width="1.8" />
        <line x1="110" y1="16" x2="117" y2="16" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round" />
        <line x1="153" y1="16" x2="160" y2="16" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round" />
      </g>
      <path d="M 114 42 L 112 22 L 128 36 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M 116 39 L 115 27 L 124 36 Z" fill="#FFFFFF" />
      <path d="M 146 42 L 154 22 L 160 40 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M 149 39 L 153 27 L 157 38 Z" fill="#FFFFFF" />
      <path d="M 36 72 C 20 56, 8 52, 5 58 C 2 64, 13 71, 22 76 C 12 81, 3 88, 7 94 C 11 99, 22 90, 37 80 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 35 76 C 35 45, 76 34, 126 36 C 166 38, 188 54, 188 78 C 188 100, 162 114, 118 114 C 72 114, 35 100, 35 76 Z" fill="#CBD5E1" stroke="#1E293B" stroke-width="2.7" stroke-linejoin="round" />
      <path d="M 41 88 C 74 96, 146 96, 186 86 C 181 104, 156 114, 118 114 C 76 114, 47 104, 41 88 Z" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M 96 40 C 106 58, 106 92, 95 112 L 108 113 C 118 92, 118 58, 109 39 Z" fill="#22D3EE" stroke="#1E293B" stroke-width="2.3" stroke-linejoin="round" />
      <line x1="101" y1="62" x2="113" y2="62" stroke="#0284C7" stroke-width="2.2" />
      <line x1="100" y1="86" x2="112" y2="86" stroke="#0284C7" stroke-width="2.2" />
      <g stroke="#0EA5E9" stroke-width="2.6" stroke-linecap="round">
        <line x1="121" y1="47" x2="128" y2="54" />
        <line x1="128" y1="47" x2="121" y2="54" />
      </g>
      <circle cx="137" cy="69" r="6" fill="#0284C7" stroke="#1E293B" stroke-width="2" />
      <circle cx="137" cy="70" r="3.5" fill="#38BDF8" />
      <circle cx="135.5" cy="67.5" r="1.8" fill="#FFFFFF" />
      <circle cx="168" cy="70" r="6" fill="#0284C7" stroke="#1E293B" stroke-width="2" />
      <circle cx="168" cy="71" r="3.5" fill="#38BDF8" />
      <circle cx="166.5" cy="68.5" r="1.8" fill="#FFFFFF" />
      <path d="M 148 78 Q 152 83 156 78.5 Q 160 83 164 78" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" />
      <path d="M 102 88 C 93 104, 77 109, 73 103 C 69 97, 81 86, 92 83 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
    </svg>
  `,

  // 6. Paus Okusora Ayane
  ayane: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 135" class="whale-svg whale-ayane">
      <g transform="rotate(-5 136 16)">
        <ellipse cx="136" cy="16" rx="23" ry="5.5" fill="none" stroke="#EF4444" stroke-width="3" />
        <circle cx="124" cy="16" r="2.2" fill="#EF4444" />
        <circle cx="148" cy="16" r="2.2" fill="#EF4444" />
      </g>
      <path d="M 36 72 C 20 56, 8 52, 5 58 C 2 64, 13 71, 22 76 C 12 81, 3 88, 7 94 C 11 99, 22 90, 37 80 Z" fill="#1E293B" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 35 76 C 35 45, 76 34, 126 36 C 166 38, 188 54, 188 78 C 188 100, 162 114, 118 114 C 72 114, 35 100, 35 76 Z" fill="#334155" stroke="#0F172A" stroke-width="2.7" stroke-linejoin="round" />
      <path d="M 41 88 C 74 96, 146 96, 186 86 C 181 104, 156 114, 118 114 C 76 114, 47 104, 41 88 Z" fill="#FEF3C7" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M 116 64 L 101 59 L 114 71 Z" fill="#FDE68A" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round" />
      <path d="M 122 46 L 116 42 L 119 49 L 115 53 L 123 50 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.6" />
      <circle cx="137" cy="69" r="5.5" fill="#B45309" />
      <circle cx="137" cy="70" r="3.5" fill="#FBBF24" />
      <circle cx="135.5" cy="67.5" r="1.6" fill="#FFFFFF" />
      <circle cx="168" cy="70" r="5.5" fill="#B45309" />
      <circle cx="168" cy="71" r="3.5" fill="#FBBF24" />
      <circle cx="166.5" cy="68.5" r="1.6" fill="#FFFFFF" />
      <g fill="none" stroke="#DC2626" stroke-width="2.8">
        <rect x="126" y="61" width="21" height="15" rx="5" />
        <rect x="158" y="62" width="21" height="15" rx="5" />
        <path d="M 147 68 Q 152.5 65 158 68" />
      </g>
      <path d="M 149 81 Q 153.5 85 158 81" fill="none" stroke="#0F172A" stroke-width="2.3" stroke-linecap="round" />
      <path d="M 105 88 C 96 104, 80 109, 76 103 C 72 97, 84 86, 95 83 Z" fill="#1E293B" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round" />
    </svg>
  `,

  // 7. Paus Kuromi Serika
  serika: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 135" class="whale-svg whale-serika">
      <g transform="rotate(-7 136 16)">
        <ellipse cx="136" cy="16" rx="22" ry="5.5" fill="none" stroke="#EC4899" stroke-width="3" />
        <ellipse cx="136" cy="16" rx="10" ry="2.5" fill="none" stroke="#F472B6" stroke-width="2" />
        <line x1="110" y1="16" x2="118" y2="16" stroke="#EC4899" stroke-width="2.4" />
        <line x1="154" y1="16" x2="162" y2="16" stroke="#EC4899" stroke-width="2.4" />
      </g>
      <path d="M 115 42 L 114 23 L 129 36 Z" fill="#1E1B4B" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M 117 39 L 117 28 L 125 36 Z" fill="#FFFFFF" />
      <path d="M 146 42 L 154 23 L 160 40 Z" fill="#1E1B4B" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M 149 39 L 153 28 L 157 38 Z" fill="#FFFFFF" />
      <path d="M 36 72 C 16 52, 4 48, 2 55 C 0 61, 12 69, 22 75 C 10 82, 2 92, 6 98 C 11 103, 22 91, 37 80 Z" fill="#312E81" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round" />
      <circle cx="34" cy="75" r="4" fill="#22D3EE" stroke="#0F172A" stroke-width="1.8" />
      <path d="M 35 76 C 35 45, 76 34, 126 36 C 166 38, 188 54, 188 78 C 188 100, 162 114, 118 114 C 72 114, 35 100, 35 76 Z" fill="#2E2A5B" stroke="#0F172A" stroke-width="2.7" stroke-linejoin="round" />
      <path d="M 41 88 C 74 96, 146 96, 186 86 C 181 104, 156 114, 118 114 C 76 114, 47 104, 41 88 Z" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round" />
      <circle cx="137" cy="70" r="5.8" fill="#BE123C" stroke="#0F172A" stroke-width="2" />
      <circle cx="137" cy="71" r="3.4" fill="#FB7185" />
      <circle cx="135.5" cy="68.5" r="1.7" fill="#FFFFFF" />
      <line x1="131" y1="61" x2="143" y2="64" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round" />
      <circle cx="168" cy="71" r="5.8" fill="#BE123C" stroke="#0F172A" stroke-width="2" />
      <circle cx="168" cy="72" r="3.4" fill="#FB7185" />
      <circle cx="166.5" cy="69.5" r="1.7" fill="#FFFFFF" />
      <line x1="174" y1="62" x2="162" y2="65" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 148 80 Q 152.5 76 157 80 Q 160 82 163 79" fill="none" stroke="#0F172A" stroke-width="2.3" stroke-linecap="round" />
      <path d="M 105 88 C 96 104, 80 109, 76 103 C 72 97, 84 86, 95 83 Z" fill="#312E81" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round" />
    </svg>
  `,

  // 8. Paus Izayoi Nonomi
  nonomi: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 135" class="whale-svg whale-nonomi">
      <g transform="rotate(-4 136 16)">
        <ellipse cx="136" cy="16" rx="20" ry="5" fill="none" stroke="#84CC16" stroke-width="3.2" />
        <ellipse cx="108" cy="12" rx="5.5" ry="2.6" transform="rotate(-22 108 12)" fill="#A3E635" stroke="#365314" stroke-width="1.4" />
        <ellipse cx="164" cy="12" rx="5.5" ry="2.6" transform="rotate(22 164 12)" fill="#A3E635" stroke="#365314" stroke-width="1.4" />
      </g>
      <circle cx="112" cy="40" r="9.5" fill="#FDE68A" stroke="#422006" stroke-width="2.4" />
      <path d="M 105 45 L 101 51 M 109 47 L 107 53" stroke="#422006" stroke-width="2" stroke-linecap="round" />
      <path d="M 36 72 C 20 56, 8 52, 5 58 C 2 64, 13 71, 22 76 C 12 81, 3 88, 7 94 C 11 99, 22 90, 37 80 Z" fill="#FCD34D" stroke="#422006" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 35 76 C 35 45, 76 34, 126 36 C 166 38, 188 54, 188 78 C 188 100, 162 114, 118 114 C 72 114, 35 100, 35 76 Z" fill="#FEF08A" stroke="#422006" stroke-width="2.7" stroke-linejoin="round" />
      <path d="M 41 88 C 74 96, 146 96, 186 86 C 181 104, 156 114, 118 114 C 76 114, 47 104, 41 88 Z" fill="#FFFFFF" stroke="#422006" stroke-width="2.4" stroke-linejoin="round" />
      <circle cx="137" cy="69" r="6.2" fill="#15803D" stroke="#422006" stroke-width="2" />
      <circle cx="137" cy="70" r="3.8" fill="#4ADE80" />
      <circle cx="135.5" cy="67.5" r="1.9" fill="#FFFFFF" />
      <circle cx="168" cy="70" r="6.2" fill="#15803D" stroke="#422006" stroke-width="2" />
      <circle cx="168" cy="71" r="3.8" fill="#4ADE80" />
      <circle cx="166.5" cy="68.5" r="1.9" fill="#FFFFFF" />
      <ellipse cx="128" cy="77" rx="5" ry="2.6" fill="#FDA4AF" opacity="0.7" />
      <ellipse cx="176" cy="78" rx="5" ry="2.6" fill="#FDA4AF" opacity="0.7" />
      <path d="M 148 78 Q 153 86 159 78 Z" fill="#F43F5E" stroke="#422006" stroke-width="2" stroke-linejoin="round" />
      <path d="M 105 88 C 96 104, 80 109, 76 103 C 72 97, 84 86, 95 83 Z" fill="#FDE047" stroke="#422006" stroke-width="2.5" stroke-linejoin="round" />
    </svg>
  `,

  // 9. Paus Kuchinashi Yume (Versi Agak Arwah / Ghost Spirit)
  yume: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 215 135" class="whale-svg whale-yume">
      <g filter="url(#ghostGlow)">
        <g transform="rotate(-5 138 14)">
          <ellipse cx="138" cy="14" rx="23" ry="5.5" fill="none" stroke="#FDE047" stroke-width="2.8" opacity="0.9" />
          <polygon points="138,10 148,14 138,18 128,14" fill="none" stroke="#FEF08A" stroke-width="1.6" />
        </g>
        <path d="M 134 36 C 126 16, 102 18, 104 34 C 105 42, 114 45, 118 41" fill="none" stroke="#6EE7B7" stroke-width="4" stroke-linecap="round" />
        <path d="M 24 44 C 24 38, 28 35, 29 32 C 30 35, 34 38, 34 44 C 34 48, 24 48, 24 44 Z" fill="#FEF08A" opacity="0.85" />
        <path d="M 48 106 C 48 101, 51 99, 52 96 C 53 99, 56 101, 56 106 C 56 109, 48 109, 48 106 Z" fill="#A7F3D0" opacity="0.8" />
        <path d="M 6 76 C 18 66, 28 74, 38 64 C 52 44, 86 34, 130 36 C 168 38, 190 54, 190 77 C 190 99, 164 112, 120 112 C 84 112, 54 102, 36 90 C 24 83, 14 90, 4 82 C 12 80, 14 77, 6 76 Z" fill="url(#yumeGhostGrad)" stroke="#34D399" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M 52 88 C 82 95, 148 95, 188 85 C 183 102, 158 112, 120 112 C 86 112, 62 103, 52 88 Z" fill="#FFFFFF" opacity="0.65" />
        <g transform="rotate(-18 114 78)">
          <rect x="107" y="75" width="14" height="5.5" rx="2" fill="#FDE68A" stroke="#D97706" stroke-width="1.2" />
          <rect x="112" y="75.5" width="4" height="4.5" fill="#FEF3C7" />
        </g>
        <path d="M 131 69 Q 137 62 143 69" fill="none" stroke="#065F46" stroke-width="2.6" stroke-linecap="round" />
        <path d="M 162 70 Q 168 63 174 70" fill="none" stroke="#065F46" stroke-width="2.6" stroke-linecap="round" />
        <ellipse cx="128" cy="76" rx="5" ry="2.5" fill="#FDA4AF" opacity="0.65" />
        <path d="M 148 76 Q 153.5 85 159 76 Z" fill="#FB7185" stroke="#065F46" stroke-width="2" stroke-linejoin="round" />
        <path d="M 106 87 C 98 102, 82 106, 78 101 C 75 96, 86 85, 96 82 Z" fill="#A7F3D0" stroke="#34D399" stroke-width="2" stroke-linejoin="round" opacity="0.85" />
      </g>
    </svg>
  `,
};

// Siluet Paus Raksasa di Lapisan Kejauhan (Memorial Lobby L2D Vibe)
const GIANT_WHALE_SILHOUETTE_SVG = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 180" width="100%" height="auto">
    <path d="M 18 96 C 48 64, 128 38, 232 42 C 254 24, 272 16, 280 20 C 284 24, 274 36, 268 44 C 336 52, 412 72, 468 86 C 488 64, 506 50, 514 54 C 518 60, 504 80, 492 94 C 504 108, 516 126, 510 132 C 502 136, 486 122, 466 102 C 392 122, 310 134, 230 132 C 218 148, 200 162, 192 158 C 188 154, 198 140, 204 132 C 118 128, 42 114, 18 96 Z"
          fill="#061d40" />
  </svg>
`;

// Referensi DOM
const aquariumFrame = document.getElementById('aquarium-frame');
const tank = document.getElementById('tank');
const silhouetteLayer = document.getElementById('silhouette-layer');
const whalesBackLayer = document.getElementById('whales-back-layer');
const whalesFrontLayer = document.getElementById('whales-front-layer');
const effectsLayer = document.getElementById('effects-layer');
const bubblesLayer = document.getElementById('bubbles-layer');

const hoshinoDock = document.getElementById('hoshino-dock');
const hoshinoRig = document.getElementById('hoshino-rig');
const hoshinoSprite = document.getElementById('hoshino-sprite');
const speechBubble = document.getElementById('speech-bubble');
const speechText = document.getElementById('speech-text');
const autoReactEl = document.getElementById('auto-react');
const zzzIndicator = document.getElementById('zzz-indicator');

const pelletCountEl = document.getElementById('pellet-count');
const headpatCountEl = document.getElementById('headpat-count');
const whaleCountEl = document.getElementById('whale-count');

const btnAddWhale = document.getElementById('btn-add-whale');
const btnTapGlass = document.getElementById('btn-tap-glass');
const btnSummonGiant = document.getElementById('btn-summon-giant');

// State Aplikasi
const state = {
  pelletCount: 0,
  headpatCount: 0,
  whales: [],
  pellets: [],
  giantWhale: null,
  isSleeping: false,
  idleTimer: null,
  speechTimer: null,
  expressionTimer: null,
  watchTimer: null,
  autoReactCooldown: 0,
  dashTimer: 0,
};

/* =========================================================
   2. SILUET PAUS RAKSASA (DEEP BACKGROUND L2D)
   ========================================================= */
function spawnGiantSilhouette() {
  if (state.giantWhale) return;

  const el = document.createElement('div');
  el.className = 'giant-silhouette';
  el.innerHTML = GIANT_WHALE_SILHOUETTE_SVG;
  silhouetteLayer.appendChild(el);

  const tankW = tank.clientWidth || 700;
  const width = el.offsetWidth || 420;
  const dir = Math.random() > 0.5 ? -1 : 1;

  state.giantWhale = {
    el,
    width,
    dir,
    x: dir === -1 ? tankW + 40 : -width - 40,
    speed: 0.28 * dir,
  };
}

function updateGiantSilhouette() {
  const g = state.giantWhale;
  if (!g) return;

  const tankW = tank.clientWidth;
  g.x += g.speed;

  const scaleX = g.dir === -1 ? 1 : -1;
  g.el.style.transform = `translate3d(${g.x.toFixed(1)}px, 0, 0) scaleX(${scaleX})`;

  if ((g.dir === -1 && g.x < -g.width - 80) || (g.dir === 1 && g.x > tankW + 80)) {
    g.el.remove();
    state.giantWhale = null;
  }
}

/* =========================================================
   3. FISIKA SEBARAN 9 VARIASI PAUS (ANTI-TUMPUK & ANTI-FLIP)
   ========================================================= */
function findLeastCrowdedY(tankH, whaleH, depthLayer) {
  const minY = 24;
  const maxY = Math.max(70, tankH - whaleH - 36);
  let bestY = minY + Math.random() * (maxY - minY);
  let bestMinGap = -1;

  for (let attempt = 0; attempt < 8; attempt++) {
    const candidateY = minY + Math.random() * (maxY - minY);
    let minGap = Infinity;
    state.whales.forEach((other) => {
      if (other.depth === depthLayer) {
        minGap = Math.min(minGap, Math.abs(other.baseY - candidateY));
      }
    });
    if (minGap > bestMinGap) {
      bestMinGap = minGap;
      bestY = candidateY;
    }
  }
  return bestY;
}

function createWhale(type = 'cool', enterFromEdge = true) {
  if (state.whales.length >= 9) return;

  const frontCount = state.whales.filter((w) => w.depth === 'front').length;
  const backCount = state.whales.filter((w) => w.depth === 'back').length;
  const depth = frontCount <= backCount ? 'front' : 'back';

  const wrapper = document.createElement('div');
  wrapper.className = `whale-wrapper layer-${depth}`;

  const inner = document.createElement('div');
  inner.className = 'whale-inner';
  inner.innerHTML = WHALE_SVGS[type] || WHALE_SVGS.cool;
  wrapper.appendChild(inner);

  if (depth === 'back') {
    whalesBackLayer.appendChild(wrapper);
  } else {
    whalesFrontLayer.appendChild(wrapper);
  }

  const tankW = tank.clientWidth || 640;
  const tankH = tank.clientHeight || 360;
  const width = inner.offsetWidth || 120;
  const height = inner.offsetHeight || 75;

  const dir = Math.random() > 0.5 ? 1 : -1;
  const startY = findLeastCrowdedY(tankH, height, depth);

  let startX;
  if (enterFromEdge) {
    startX = dir === 1 ? -width * 0.85 : tankW - width * 0.15;
  } else {
    startX = Math.random() * Math.max(40, tankW - width - 30) + 15;
  }

  const depthSpeedFactor = depth === 'back' ? 0.78 : 1;
  const baseSpeed = ((type === 'smol' ? 0.78 : 0.54) + Math.random() * 0.34) * depthSpeedFactor;

  state.whales.push({
    id: Date.now() + Math.random(),
    type,
    depth,
    wrapper,
    inner,
    width,
    height,
    x: startX,
    baseY: startY,
    y: startY,
    dir,
    speed: baseSpeed,
    phase: Math.random() * Math.PI * 2,
    bobAmp: (depth === 'back' ? 4 : 6) + Math.random() * 4,
    bobFreq: 0.0015 + Math.random() * 0.0008,
    hoverTimer: 0,
    targetPellet: null,
  });

  whaleCountEl.textContent = state.whales.length;
}

function updateWhales(timestamp) {
  const tankW = tank.clientWidth;
  const tankH = tank.clientHeight;
  const maxY = Math.max(60, tankH - 34);
  const speedMultiplier = state.dashTimer > 0 ? 2.6 : 1;
  if (state.dashTimer > 0) state.dashTimer -= 1;
  if (state.autoReactCooldown > 0) state.autoReactCooldown -= 1;

  state.whales.forEach((w, idx) => {
    w.width = w.inner.offsetWidth || w.width;
    w.height = w.inner.offsetHeight || w.height;
    let tiltDeg = 0;

    // 1. Soft Separation agar paus menyebar natural & tidak menumpuk
    let sepX = 0;
    let sepY = 0;
    for (let j = 0; j < state.whales.length; j++) {
      if (idx === j) continue;
      const other = state.whales[j];
      if (other.depth !== w.depth) continue;

      const dx = (w.x + w.width / 2) - (other.x + other.width / 2);
      const dy = (w.y + w.height / 2) - (other.y + other.height / 2);
      const dist = Math.hypot(dx, dy);
      const minComfortDist = (w.width + other.width) * 0.48;

      if (dist > 0 && dist < minComfortDist) {
        const push = (minComfortDist - dist) / minComfortDist;
        sepX += (dx / dist) * push * 0.45;
        sepY += (dy / dist) * push * 0.55;
      }
    }

    // 2. Deteksi Pelet Terdekat
    if (!w.targetPellet || !state.pellets.includes(w.targetPellet)) {
      w.targetPellet = null;
      let nearest = null;
      let minDist = Infinity;

      state.pellets.forEach((p) => {
        if (!p.claimedBy || p.claimedBy === w.id) {
          const cx = w.x + w.width / 2;
          const cy = w.y + w.height / 2;
          const dist = Math.hypot(p.x - cx, p.y - cy);
          if (dist < minDist) {
            minDist = dist;
            nearest = p;
          }
        }
      });

      if (nearest) {
        nearest.claimedBy = w.id;
        w.targetPellet = nearest;
        w.hoverTimer = 0;
      }
    }

    if (w.targetPellet) {
      const p = w.targetPellet;
      const cx = w.x + w.width / 2;
      const cy = w.y + w.height / 2;
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy);

      if (Math.abs(dx) > 4) {
        w.dir = dx >= 0 ? 1 : -1;
      }

      if (dist > 24) {
        const chaseSpeed = w.speed * 1.85 * speedMultiplier;
        w.x += (dx / dist) * chaseSpeed;
        w.y += (dy / dist) * chaseSpeed;
        w.baseY = w.y;
        const rawTilt = (dy / dist) * 8 * w.dir;
        tiltDeg = Math.max(-8, Math.min(8, rawTilt));
      } else {
        eatPellet(w, p);
      }
    } else {
      if (w.hoverTimer > 0) {
        w.hoverTimer -= 1;
      } else {
        if (Math.random() < 0.0022 && state.dashTimer === 0) {
          w.hoverTimer = 70 + Math.floor(Math.random() * 90);
        }
        w.x += w.dir * w.speed * speedMultiplier + sepX;
      }

      w.baseY = Math.max(24, Math.min(maxY - w.height, w.baseY + sepY));

      // Pantulan dinding kaca: picu reaksi Hoshino saat paus mendekati kaca KIRI
      if (w.x <= 10 && w.dir === -1) {
        w.dir = 1;
        if (!state.isSleeping && state.autoReactCooldown === 0 && Math.random() > 0.45) {
          triggerAutoObserverReaction();
        }
      } else if (w.x + w.width >= tankW - 10 && w.dir === 1) {
        w.dir = -1;
      }

      const bobOffset = Math.sin(timestamp * w.bobFreq + w.phase) * w.bobAmp;
      w.y = Math.max(22, Math.min(maxY - w.height, w.baseY + bobOffset));
      tiltDeg = Math.cos(timestamp * w.bobFreq + w.phase) * 3;
    }

    w.wrapper.style.transform = `translate3d(${w.x.toFixed(1)}px, ${w.y.toFixed(1)}px, 0) scaleX(${w.dir})`;
    w.inner.style.transform = `rotate(${tiltDeg.toFixed(1)}deg)`;
  });
}

/* =========================================================
   4. SISTEM PEMBERIAN MAKAN & REAKSI PENGAMAT HOSHINO
   ========================================================= */
function triggerObserverLean() {
  clearTimeout(state.watchTimer);
  hoshinoRig.classList.add('watching-pellet');
  state.watchTimer = setTimeout(() => {
    hoshinoRig.classList.remove('watching-pellet');
  }, 1800);
}

function triggerAutoObserverReaction() {
  state.autoReactCooldown = 340;
  const icons = ['♪', '✦', '♥'];
  autoReactEl.textContent = icons[Math.floor(Math.random() * icons.length)];
  autoReactEl.classList.remove('hidden');
  triggerObserverLean();

  setTimeout(() => {
    autoReactEl.classList.add('hidden');
  }, 1200);
}

function createRipple(x, y) {
  const ripple = document.createElement('div');
  ripple.className = 'ripple';
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  effectsLayer.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

function spawnHeart(x, y) {
  const heart = document.createElement('div');
  heart.className = 'heart-particle';
  heart.textContent = '♥';
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  effectsLayer.appendChild(heart);
  heart.addEventListener('animationend', () => heart.remove());
}

function spawnPellet(x, y) {
  const el = document.createElement('div');
  el.className = 'pellet';
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  effectsLayer.appendChild(el);

  state.pellets.push({
    id: Date.now() + Math.random(),
    x,
    y,
    el,
    claimedBy: null,
    settledTime: 0,
  });
}

function updatePellets() {
  const floorY = tank.clientHeight - 28;

  for (let i = state.pellets.length - 1; i >= 0; i--) {
    const p = state.pellets[i];
    if (p.y < floorY) {
      p.y += 0.62;
      p.el.style.top = `${p.y.toFixed(1)}px`;
    } else {
      p.settledTime += 1;
      if (p.settledTime > 360) {
        p.el.remove();
        state.pellets.splice(i, 1);
      }
    }
  }
}

function eatPellet(whale, pellet) {
  const idx = state.pellets.indexOf(pellet);
  if (idx !== -1) {
    pellet.el.remove();
    state.pellets.splice(idx, 1);
  }
  whale.targetPellet = null;

  whale.inner.classList.remove('eating');
  void whale.inner.offsetWidth;
  whale.inner.classList.add('eating');

  spawnHeart(pellet.x, pellet.y - 10);

  state.pelletCount += 1;
  pelletCountEl.textContent = state.pelletCount;
  saveState();

  if (!state.isSleeping) {
    setHoshinoExpression('happy', 1400);
  }
}

tank.addEventListener('pointerdown', (e) => {
  const rect = tank.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  createRipple(x, y);
  spawnPellet(x, y);

  if (state.isSleeping) {
    wakeUpHoshino();
  } else {
    triggerObserverLean();
    resetIdleTimer();
  }
});

/* =========================================================
   5. INTERAKSI HOSHINO (HEADPAT & AUTO-SLEEP 10 DETIK)
   ========================================================= */
function setHoshinoExpression(stateName, revertAfterMs = 0) {
  clearTimeout(state.expressionTimer);
  hoshinoSprite.src = HOSHINO_SPRITES[stateName] || HOSHINO_SPRITES.idle;

  if (revertAfterMs > 0) {
    state.expressionTimer = setTimeout(() => {
      if (!state.isSleeping) {
        hoshinoSprite.src = HOSHINO_SPRITES.idle;
      }
    }, revertAfterMs);
  }
}

function showSpeech(text, durationMs = 3600) {
  clearTimeout(state.speechTimer);
  speechText.textContent = text;
  speechBubble.classList.remove('hidden');

  state.speechTimer = setTimeout(() => {
    speechBubble.classList.add('hidden');
  }, durationMs);
}

function resetIdleTimer() {
  clearTimeout(state.idleTimer);
  state.idleTimer = setTimeout(() => {
    state.isSleeping = true;
    setHoshinoExpression('sleep');
    zzzIndicator.classList.remove('hidden');
    speechBubble.classList.add('hidden');
  }, 10000);
}

function wakeUpHoshino() {
  state.isSleeping = false;
  zzzIndicator.classList.add('hidden');
  setHoshinoExpression('surprised', 1500);
  showSpeech('Uwaa?! Eh, Sensei toh... ketiduran bentar di depan kaca akuarium~');
  resetIdleTimer();
}

hoshinoDock.addEventListener('pointerdown', (e) => {
  e.stopPropagation();

  if (state.isSleeping) {
    wakeUpHoshino();
    return;
  }

  hoshinoDock.classList.remove('headpat');
  void hoshinoDock.offsetWidth;
  hoshinoDock.classList.add('headpat');

  state.headpatCount += 1;
  headpatCountEl.textContent = state.headpatCount;
  saveState();

  const randomExpr = Math.random() > 0.35 ? 'happy' : 'uhe';
  const randomQuote = HOSHINO_QUOTES[Math.floor(Math.random() * HOSHINO_QUOTES.length)];

  setHoshinoExpression(randomExpr, 2200);
  showSpeech(randomQuote, 3600);
  resetIdleTimer();
});

/* =========================================================
   6. KONTROL GALERI, ALIRAN GELEMBUNG MIKRO & LOCALSTORAGE
   ========================================================= */
function saveState() {
  localStorage.setItem(
    'abydos_l2d_gallery_v2',
    JSON.stringify({
      pelletCount: state.pelletCount,
      headpatCount: state.headpatCount,
    })
  );
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('abydos_l2d_gallery_v2'));
    if (saved) {
      state.pelletCount = Number(saved.pelletCount) || 0;
      state.headpatCount = Number(saved.headpatCount) || 0;
    }
  } catch (_) {}

  pelletCountEl.textContent = state.pelletCount;
  headpatCountEl.textContent = state.headpatCount;
}

const WHALE_SPAWN_QUOTES = {
  shiroko: 'Nn~ paus serigala abu-abu milik Shiroko ikut berenang masuk...',
  ayane: 'Wah, paus berkacamata merah yang rajin kayak Ayane~',
  serika: 'Uhe~ paus kucing twintail mirip Serika baru masuk, jangan galak-galak ya~',
  nonomi: 'Paus pirang ceria mirip Nonomi datang~ suasananya langsung hangat!',
  yume: 'Eh... paus mint transparan yang melayang lembut itu... Yume-senpai...?',
};

btnAddWhale.addEventListener('click', () => {
  if (state.whales.length >= 9) {
    showSpeech('Uhe~ seluruh 9 paus Abydos udah kumpul semua di tangki, Sensei~');
    return;
  }

  // Pastikan seluruh 9 varian muncul merata satu per satu
  const counts = WHALE_TYPES.map((t) => ({
    type: t,
    count: state.whales.filter((w) => w.type === t).length,
  }));
  counts.sort((a, b) => a.count - b.count);
  const nextType = counts[0].type;

  createWhale(nextType, true);
  triggerObserverLean();

  if (nextType === 'yume') {
    setHoshinoExpression('uhe', 2400);
  }
  showSpeech(WHALE_SPAWN_QUOTES[nextType] || 'Ada paus varian baru berenang masuk~ uhe~');
  resetIdleTimer();
});

btnTapGlass.addEventListener('click', () => {
  aquariumFrame.classList.remove('shake');
  void aquariumFrame.offsetWidth;
  aquariumFrame.classList.add('shake');

  state.dashTimer = 90;
  state.whales.forEach((w) => {
    w.hoverTimer = 0;
    w.inner.classList.remove('dashing');
    void w.inner.offsetWidth;
    w.inner.classList.add('dashing');
  });

  state.isSleeping = false;
  zzzIndicator.classList.add('hidden');
  setHoshinoExpression('surprised', 1800);
  showSpeech('Hyaa?! Jangan diketok kenceng-kenceng kacanya, Sensei~');
  resetIdleTimer();
});

btnSummonGiant.addEventListener('click', () => {
  if (state.giantWhale) {
    showSpeech('Itu siluet paus raksasanya masih lewat di belakang kaca, Sensei~');
    return;
  }
  spawnGiantSilhouette();
  triggerObserverLean();
  showSpeech('Waaah... paus raksasanya muncul di balik kabut biru~');
  resetIdleTimer();
});

const BUBBLE_VENTS = [14, 38, 64, 86];

function spawnMicroBubbleStream() {
  const ventX = BUBBLE_VENTS[Math.floor(Math.random() * BUBBLE_VENTS.length)];
  const bubble = document.createElement('div');
  bubble.className = 'micro-bubble';

  const size = 2.5 + Math.random() * 4.5;
  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;
  bubble.style.left = `calc(${ventX}% + ${(Math.random() - 0.5) * 26}px)`;
  bubble.style.animationDuration = `${4.2 + Math.random() * 2.8}s`;

  bubblesLayer.appendChild(bubble);
  bubble.addEventListener('animationend', () => bubble.remove());
}

function initMarineSnow() {
  for (let i = 0; i < 18; i++) {
    const speck = document.createElement('div');
    speck.className = 'marine-snow';
    speck.style.left = `${Math.random() * 96}%`;
    speck.style.top = `${10 + Math.random() * 78}%`;
    speck.style.animationDelay = `${Math.random() * 5}s`;
    bubblesLayer.appendChild(speck);
  }
}

function gameLoop(timestamp) {
  updateGiantSilhouette();
  updateWhales(timestamp);
  updatePellets();
  requestAnimationFrame(gameLoop);
}

function init() {
  loadState();
  initMarineSnow();

  // Mulai dengan 3 variasi awal + siluet raksasa di latar belakang
  createWhale('cool', false);
  createWhale('smol', false);
  createWhale('pink', false);
  spawnGiantSilhouette();

  setInterval(spawnMicroBubbleStream, 320);
  setInterval(() => {
    if (!state.giantWhale && Math.random() > 0.4) {
      spawnGiantSilhouette();
    }
  }, 18000);

  resetIdleTimer();
  requestAnimationFrame(gameLoop);
}

init();