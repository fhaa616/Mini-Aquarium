/* =========================================================
   1. KONFIGURASI ASET HOSHINO & 9 PAUS TETAP ABYDOS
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

const FIXED_WHALE_ROSTER = [
  'shiroko',
  'ayane',
  'serika',
  'nonomi',
  'yume',
  'cool',
  'smol',
  'pink',
  'royal',
];

const WHALE_SVGS = {
  shiroko: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 135" width="126" height="81" class="whale-svg whale-shiroko">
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

  ayane: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 135" width="126" height="81" class="whale-svg whale-ayane">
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

  serika: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 135" width="126" height="81" class="whale-svg whale-serika">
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

  nonomi: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 135" width="126" height="81" class="whale-svg whale-nonomi">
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

  yume: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 215 135" width="130" height="82" class="whale-svg whale-yume">
      <defs>
        <linearGradient id="yumeGhostInlineGrad" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#A7F3D0" stop-opacity="0.95" />
          <stop offset="65%" stop-color="#6EE7B7" stop-opacity="0.82" />
          <stop offset="100%" stop-color="#ECFDF5" stop-opacity="0.25" />
        </linearGradient>
      </defs>
      <g>
        <g transform="rotate(-5 138 14)">
          <ellipse cx="138" cy="14" rx="23" ry="5.5" fill="none" stroke="#FDE047" stroke-width="2.8" opacity="0.92" />
          <polygon points="138,10 148,14 138,18 128,14" fill="none" stroke="#FEF08A" stroke-width="1.6" />
        </g>
        <path d="M 134 36 C 126 16, 102 18, 104 34 C 105 42, 114 45, 118 41" fill="none" stroke="#6EE7B7" stroke-width="4" stroke-linecap="round" />
        <path d="M 24 44 C 24 38, 28 35, 29 32 C 30 35, 34 38, 34 44 C 34 48, 24 48, 24 44 Z" fill="#FEF08A" opacity="0.88" />
        <path d="M 48 106 C 48 101, 51 99, 52 96 C 53 99, 56 101, 56 106 C 56 109, 48 109, 48 106 Z" fill="#A7F3D0" opacity="0.85" />
        <path d="M 6 76 C 18 66, 28 74, 38 64 C 52 44, 86 34, 130 36 C 168 38, 190 54, 190 77 C 190 99, 164 112, 120 112 C 84 112, 54 102, 36 90 C 24 83, 14 90, 4 82 C 12 80, 14 77, 6 76 Z" fill="url(#yumeGhostInlineGrad)" stroke="#34D399" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M 52 88 C 82 95, 148 95, 188 85 C 183 102, 158 112, 120 112 C 86 112, 62 103, 52 88 Z" fill="#FFFFFF" opacity="0.68" />
        <g transform="rotate(-18 114 78)">
          <rect x="107" y="75" width="14" height="5.5" rx="2" fill="#FDE68A" stroke="#D97706" stroke-width="1.2" />
          <rect x="112" y="75.5" width="4" height="4.5" fill="#FEF3C7" />
        </g>
        <path d="M 131 69 Q 137 62 143 69" fill="none" stroke="#065F46" stroke-width="2.6" stroke-linecap="round" />
        <path d="M 162 70 Q 168 63 174 70" fill="none" stroke="#065F46" stroke-width="2.6" stroke-linecap="round" />
        <ellipse cx="128" cy="76" rx="5" ry="2.5" fill="#FDA4AF" opacity="0.65" />
        <path d="M 148 76 Q 153.5 85 159 76 Z" fill="#FB7185" stroke="#065F46" stroke-width="2" stroke-linejoin="round" />
        <path d="M 106 87 C 98 102, 82 106, 78 101 C 75 96, 86 85, 96 82 Z" fill="#A7F3D0" stroke="#34D399" stroke-width="2" stroke-linejoin="round" opacity="0.88" />
      </g>
    </svg>
  `,

  cool: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 130" width="134" height="83" class="whale-svg whale-cool">
      <ellipse cx="44" cy="66" rx="14" ry="25" fill="#0284C7" stroke="#1E293B" stroke-width="2.5" />
      <path d="M 38 62 C 22 46, 10 42, 7 48 C 4 54, 15 61, 24 66 C 14 71, 5 78, 9 84 C 13 89, 24 80, 39 70 Z" fill="#5372AD" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M 38 66 C 38 35, 78 24, 128 26 C 168 28, 192 45, 192 68 C 192 91, 166 106, 120 106 C 74 106, 38 91, 38 66 Z" fill="#6282BE" stroke="#1E293B" stroke-width="2.8" stroke-linejoin="round" />
      <path d="M 76 34 C 102 30, 134 31, 156 37" fill="none" stroke="#93C5FD" stroke-width="3.2" stroke-linecap="round" opacity="0.65" />
      <path d="M 44 79 C 76 87, 150 87, 190 77 C 185 95, 160 106, 120 106 C 78 106, 50 95, 44 79 Z" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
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

  smol: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 185 120" width="96" height="62" class="whale-svg whale-smol">
      <path d="M 32 58 C 17 44, 6 40, 3 46 C 1 51, 11 58, 19 62 C 10 67, 2 74, 5 79 C 9 84, 19 76, 33 66 Z" fill="#5372AD" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 30 62 C 30 33, 68 22, 116 24 C 154 26, 176 42, 176 64 C 176 85, 152 99, 108 99 C 64 99, 30 85, 30 62 Z" fill="#6282BE" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M 36 74 C 66 82, 136 82, 174 72 C 170 89, 146 99, 108 99 C 68 99, 42 89, 36 74 Z" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M 168 69 C 177 72, 182 78, 176 82 C 171 84, 165 79, 164 74 Z" fill="#5372AD" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round" />
      <rect x="120" y="55" width="12" height="4.5" rx="2.2" fill="#1E293B" />
      <rect x="152" y="56" width="12" height="4.5" rx="2.2" fill="#1E293B" />
      <path d="M 135 63 Q 139 68 143 63.5 Q 147 68 151 63" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 98 72 C 90 88, 74 92, 70 87 C 67 82, 78 71, 88 68 Z" fill="#6282BE" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
    </svg>
  `,

  pink: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 125" width="108" height="71" class="whale-svg whale-pink">
      <path d="M 32 60 C 17 46, 6 42, 3 48 C 1 53, 11 60, 19 64 C 10 69, 2 76, 5 81 C 9 86, 19 78, 33 68 Z" fill="#DB2777" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 30 64 C 30 35, 70 24, 118 26 C 156 28, 178 44, 178 66 C 178 87, 154 101, 110 101 C 66 101, 30 87, 30 64 Z" fill="#F472B6" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" />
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

  royal: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 135" width="122" height="82" class="whale-svg whale-royal">
      <path d="M 118 24 Q 112 10 104 14 M 122 24 Q 128 10 136 14" fill="none" stroke="#BAE6FD" stroke-width="2.6" stroke-linecap="round" />
      <path d="M 34 68 C 19 54, 8 50, 5 56 C 3 61, 13 68, 21 72 C 12 77, 4 84, 7 89 C 11 94, 21 86, 35 76 Z" fill="#1E40AF" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M 32 72 C 32 42, 72 31, 122 33 C 160 35, 184 51, 184 74 C 184 96, 158 110, 114 110 C 70 110, 32 96, 32 72 Z" fill="#3B6BC6" stroke="#1E293B" stroke-width="2.7" stroke-linejoin="round" />
      <path d="M 38 85 C 68 93, 142 93, 182 83 C 178 100, 154 110, 114 110 C 74 110, 44 100, 38 85 Z" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round" />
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
};

const GIANT_WHALE_SILHOUETTE_SVG = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 180" width="440" height="152">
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
  if (state.giantWhale || !silhouetteLayer) return;

  const el = document.createElement('div');
  el.className = 'giant-silhouette';
  el.innerHTML = GIANT_WHALE_SILHOUETTE_SVG;
  silhouetteLayer.appendChild(el);

  const tankW = tank.clientWidth || 700;
  const width = el.offsetWidth || 440;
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
   3. INISIALISASI 9 PAUS TETAP ABYDOS (SEBARAN TERATUR)
   ========================================================= */
function createFixedWhale(type, laneRatio, depth) {
  const wrapper = document.createElement('div');
  wrapper.className = `whale-wrapper layer-${depth}`;

  const inner = document.createElement('div');
  inner.className = 'whale-inner';
  inner.innerHTML = WHALE_SVGS[type] || WHALE_SVGS.shiroko;
  wrapper.appendChild(inner);

  if (depth === 'back' && whalesBackLayer) {
    whalesBackLayer.appendChild(wrapper);
  } else if (whalesFrontLayer) {
    whalesFrontLayer.appendChild(wrapper);
  }

  const tankW = tank.clientWidth || 640;
  const tankH = tank.clientHeight || 420;
  const width = inner.offsetWidth || 126;
  const height = inner.offsetHeight || 81;

  const minY = 24;
  const maxY = Math.max(70, tankH - height - 36);
  const startY = minY + laneRatio * (maxY - minY);
  const startX = Math.random() * Math.max(40, tankW - width - 30) + 15;
  const dir = Math.random() > 0.5 ? 1 : -1;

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
    flip: dir,
    speed: baseSpeed,
    phase: Math.random() * Math.PI * 2,
    bobAmp: (depth === 'back' ? 4 : 6) + Math.random() * 4,
    bobFreq: 0.0015 + Math.random() * 0.0008,
    hoverTimer: 0,
    targetPellet: null,
  });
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

    // Soft Separation agar antar paus tidak saling menumpuk vertikal
    let sepX = 0;
    let sepY = 0;
    for (let j = 0; j < state.whales.length; j++) {
      if (idx === j) continue;
      const other = state.whales[j];
      if (other.depth !== w.depth) continue;

      const dx = (w.x + w.width / 2) - (other.x + other.width / 2);
      const dy = (w.y + w.height / 2) - (other.y + other.height / 2);
      const dist = Math.hypot(dx, dy);
      const minComfortDist = (w.width + other.width) * 0.54;

      if (dist > 0 && dist < minComfortDist) {
        const push = (minComfortDist - dist) / minComfortDist;
        sepX += (dx / dist) * push * 0.55;
        sepY += (dy / dist) * push * 0.75;
      }
    }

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
        const boost = w.boost > 0 ? (w.boost--, 2.8) : 1;
        w.x += w.dir * w.speed * speedMultiplier * boost + sepX;
      }

      w.baseY = Math.max(24, Math.min(maxY - w.height, w.baseY + sepY));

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
      if (Math.random() < 0.0012) spawnWhaleBubbles(w);
    }

    w.flip += (w.dir - w.flip) * 0.14; // berbalik badan halus
    w.wrapper.style.transform = `translate3d(${w.x.toFixed(1)}px, ${w.y.toFixed(1)}px, 0) scaleX(${w.flip.toFixed(3)})`;
    w.inner.style.transform = `rotate(${tiltDeg.toFixed(1)}deg)`;
  });
}

/* =========================================================
   4. SISTEM PEMBERIAN MAKAN & REAKSI PENGAMAT HOSHINO
   ========================================================= */
function triggerObserverLean() {
  if (!hoshinoRig) return;
  clearTimeout(state.watchTimer);
  hoshinoRig.classList.add('watching-pellet');
  state.watchTimer = setTimeout(() => {
    hoshinoRig.classList.remove('watching-pellet');
  }, 1800);
}

function triggerAutoObserverReaction() {
  state.autoReactCooldown = 340;
  if (autoReactEl) {
    const icons = ['♪', '✦', '♥'];
    autoReactEl.textContent = icons[Math.floor(Math.random() * icons.length)];
    autoReactEl.classList.remove('hidden');
    setTimeout(() => autoReactEl.classList.add('hidden'), 1200);
  }
  triggerObserverLean();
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
  if (effectsLayer.childElementCount > 60) return; // batas partikel (hemat HP)
  const heart = document.createElement('div');
  heart.className = 'heart-particle';
  heart.textContent = '♥';
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  effectsLayer.appendChild(heart);
  heart.addEventListener('animationend', () => heart.remove());
}

function spawnPellet(x, y) {
  sfx.splash();
  if (tapGuide) tapGuide.classList.add('gone');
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
  sfx.eat();

  state.pelletCount += 1;
  if (pelletCountEl) pelletCountEl.textContent = state.pelletCount;
  bump(pelletCountEl);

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
function swapHoshinoSprite(src) {
  if (hoshinoSprite.getAttribute('src') === src) return;
  hoshinoSprite.classList.remove('expr-swap');
  void hoshinoSprite.offsetWidth;
  hoshinoSprite.src = src;
  hoshinoSprite.classList.add('expr-swap');
}

function setHoshinoExpression(stateName, revertAfterMs = 0) {
  if (!hoshinoSprite) return;
  clearTimeout(state.expressionTimer);
  swapHoshinoSprite(HOSHINO_SPRITES[stateName] || HOSHINO_SPRITES.idle);
  if (stateName === 'uhe') sfx.uhe();

  if (revertAfterMs > 0) {
    state.expressionTimer = setTimeout(() => {
      if (!state.isSleeping) swapHoshinoSprite(HOSHINO_SPRITES.idle);
    }, revertAfterMs);
  }
}

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Dialog Hoshino diketik huruf per huruf
function typeSpeech(text) {
  clearInterval(state.typeTimer);
  speechText.textContent = '';
  if (REDUCED) { speechText.textContent = text; return; }
  let i = 0;
  speechBubble.classList.add('typing');
  state.typeTimer = setInterval(() => {
    i += 1;
    speechText.textContent = text.slice(0, i);
    if (i >= text.length) {
      clearInterval(state.typeTimer);
      speechBubble.classList.remove('typing');
    }
  }, 28);
}

function showSpeech(text, durationMs = 3600) {
  if (!speechBubble) return;
  clearTimeout(state.speechTimer);

  if (speechText) {
    typeSpeech(text);
  } else {
    speechBubble.textContent = text;
  }
  speechBubble.classList.remove('hidden');
  sfx.blip();

  state.speechTimer = setTimeout(() => {
    speechBubble.classList.add('hidden');
  }, durationMs);
}

function resetIdleTimer() {
  clearTimeout(state.idleTimer);
  state.idleTimer = setTimeout(() => {
    state.isSleeping = true;
    setHoshinoExpression('sleep');
    if (zzzIndicator) zzzIndicator.classList.remove('hidden');
    if (speechBubble) speechBubble.classList.add('hidden');
  }, 10000);
}

function wakeUpHoshino() {
  state.isSleeping = false;
  if (zzzIndicator) zzzIndicator.classList.add('hidden');
  setHoshinoExpression('surprised', 1500);
  showSpeech('Uwaa?! Eh, Sensei toh... ketiduran bentar di depan kaca akuarium~');
  resetIdleTimer();
}

if (hoshinoDock) {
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
    if (headpatCountEl) headpatCountEl.textContent = state.headpatCount;
    bump(headpatCountEl);
    sfx.pat();

    const randomExpr = Math.random() > 0.35 ? 'happy' : 'uhe';
    const randomQuote = HOSHINO_QUOTES[Math.floor(Math.random() * HOSHINO_QUOTES.length)];

    setHoshinoExpression(randomExpr, 2200);
    showSpeech(randomQuote, 3600);
    resetIdleTimer();
  });
}

/* =========================================================
   6. KONTROL GALERI & ALIRAN GELEMBUNG MIKRO
   ========================================================= */
if (btnTapGlass) {
  btnTapGlass.addEventListener('click', () => {
    sfx.tap();
    if (aquariumFrame) {
      aquariumFrame.classList.remove('shake');
      void aquariumFrame.offsetWidth;
      aquariumFrame.classList.add('shake');
    }

    state.dashTimer = 90;
    state.whales.forEach((w) => {
      w.hoverTimer = 0;
      w.inner.classList.remove('dashing');
      void w.inner.offsetWidth;
      w.inner.classList.add('dashing');
    });

    state.isSleeping = false;
    if (zzzIndicator) zzzIndicator.classList.add('hidden');
    setHoshinoExpression('surprised', 1800);
    showSpeech('Hyaa?! Jangan diketok kenceng-kenceng kacanya, Sensei~');
    resetIdleTimer();
  });
}

if (btnSummonGiant) {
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
}

const BUBBLE_VENTS = [14, 38, 64, 86];

function spawnMicroBubbleStream() {
  if (document.hidden) return;
  if (!bubblesLayer) return;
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
  if (Math.random() < 0.12) sfx.bubble(0.015);
}

function initMarineSnow() {
  if (!bubblesLayer) return;
  for (let i = 0; i < (IS_MOBILE ? 10 : 18); i++) {
    const speck = document.createElement('div');
    speck.className = 'marine-snow';
    speck.style.left = `${Math.random() * 96}%`;
    speck.style.top = `${10 + Math.random() * 78}%`;
    speck.style.animationDelay = `${Math.random() * 5}s`;
    bubblesLayer.appendChild(speck);
  }
}

const STEP_MS = 1000 / 60;
let lastFrame = 0;
let accumulator = 0;

function gameLoop(timestamp) {
  if (!lastFrame) lastFrame = timestamp;
  accumulator += Math.min(timestamp - lastFrame, 100); // batas setelah tab di-background
  lastFrame = timestamp;

  // Logika selalu 60 langkah/detik, berapa pun refresh rate layarnya
  while (accumulator >= STEP_MS) {
    updateGiantSilhouette();
    updateWhales(timestamp);
    updatePellets();
    accumulator -= STEP_MS;
  }
  updateParallax();
  requestAnimationFrame(gameLoop);
}

/* =========================================================
   7. AUDIO SINTETIS (WEB AUDIO API) + SLOT BGM LOKAL
   ========================================================= */
// Sementara hanya BGM. Voice (headpat, uhe, dll.) nanti ditambahkan di sini.
const LOCAL_AUDIO = {
  bgm: './assets/audio/bgm.mp3',
};
const localFiles = {};
Object.entries(LOCAL_AUDIO).forEach(([key, src]) => {
  const a = new Audio(src);
  a.preload = 'auto';
  a.addEventListener('canplaythrough', () => {
    localFiles[key] = a;
    if (key === 'bgm') sfx.adoptBgmFile(); // beralih dari pad sintesis kalau audio sudah terlanjur mulai
  }, { once: true });
  a.addEventListener('error', () => { localFiles[key] = false; }, { once: true });
  a.load();
});

const sfx = (() => {
  let ctx = null, master = null, noiseBuf = null, bgmStarted = false;
  let bgmFilter = null, bgmGain = null, padOscs = [], wasSleeping = false, step = 0;
  let muted = false;

  // Fmaj7 -> Em7 -> Dm7 -> Cmaj7: turun pelan, terasa mengantuk
  const CHORDS = [
    [174.61, 220.0, 261.63, 329.63],
    [164.81, 196.0, 246.94, 293.66],
    [146.83, 174.61, 220.0, 261.63],
    [130.81, 164.81, 196.0, 246.94],
  ];

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.8;
    master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }

  function tone(freq, dur, { type = 'sine', vol = 0.06, slideTo = 0, delay = 0 } = {}) {
    if (!ctx || muted) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  function noise(dur, freq, vol, type = 'bandpass') {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    src.buffer = noiseBuf;
    f.type = type;
    f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(master);
    src.start(t);
    src.stop(t + dur);
  }

  // Lonceng music-box: nada dasar + partial tinggi yang cepat hilang
  function bell(freq, vol = 0.03, delay = 0) {
    tone(freq, 2.2, { vol, delay });
    tone(freq * 2.76, 0.7, { vol: vol * 0.3, delay });
  }

  function voice(key) {
    const a = localFiles[key];
    if (!a || muted) return false;
    a.currentTime = 0;
    a.play().catch(() => {});
    return true;
  }

  // Mood mengikuti state.isSleeping: tidur = musik meredam, bangun = cerah lagi
  function setMood(sleeping) {
    const t = ctx.currentTime;
    if (bgmFilter) {
      bgmFilter.frequency.setTargetAtTime(sleeping ? 320 : 900, t, 1.2);
      bgmGain.gain.setTargetAtTime(sleeping ? 0.028 : 0.045, t, 1.2);
    }
    if (localFiles.bgm) localFiles.bgm.volume = sleeping ? 0.15 : 0.35;
    if (sleeping !== wasSleeping) {
      wasSleeping = sleeping;
      if (sleeping) [392, 329.63, 261.63].forEach((f, i) => bell(f, 0.03, i * 0.5)); // lullaby turun
      else { bell(659.25, 0.035); bell(783.99, 0.03, 0.18); }                         // chime bangun
    }
  }

  function tick() {
    if (!ctx || document.hidden) return;
    const sleeping = state.isSleeping;
    setMood(sleeping);
    if (!localFiles.bgm) {
      const chord = CHORDS[Math.floor(step / 4) % CHORDS.length];
      if (step % 4 === 0) {
        padOscs.forEach((o, i) => o.frequency.setTargetAtTime(chord[i], ctx.currentTime, 0.7));
      }
      if (!sleeping && (step % 4 === 0 || step % 4 === 2 || Math.random() < 0.25)) {
        bell(chord[Math.floor(Math.random() * 4)] * 2, 0.022);
      }
    }
    step++;
  }

  function startBgm() {
    if (localFiles.bgm) {
      const a = localFiles.bgm;
      a.loop = true; a.volume = 0.35; a.muted = muted;
      a.play().catch(() => {});
    } else {
      bgmFilter = ctx.createBiquadFilter();
      bgmFilter.type = 'lowpass';
      bgmFilter.frequency.value = 900;
      bgmGain = ctx.createGain();
      bgmGain.gain.value = 0.045;
      bgmFilter.connect(bgmGain).connect(master);

      // "Tape wobble" halus supaya terasa lo-fi
      const wob = ctx.createOscillator();
      const wobG = ctx.createGain();
      wob.frequency.value = 0.35;
      wobG.gain.value = 6;
      wob.connect(wobG);
      wob.start();

      padOscs = CHORDS[0].map((f) => {
        const o = ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.value = f;
        wobG.connect(o.detune);
        o.connect(bgmFilter);
        o.start();
        return o;
      });
    }
    setInterval(tick, 1500);
  }

  return {
    unlock() {
      if (!ensure()) return;
      if (ctx.state === 'suspended') ctx.resume();
      if (!bgmStarted) { bgmStarted = true; startBgm(); }
    },
    suspend(flag) {
      const b = localFiles.bgm;
      if (b && bgmStarted) { if (flag) b.pause(); else if (!muted) b.play().catch(() => {}); }
      if (!ctx) return;
      if (flag) ctx.suspend(); else if (!muted) ctx.resume();
    },
    toggle() {
      muted = !muted;
      if (localFiles.bgm) localFiles.bgm.muted = muted;
      if (!muted) this.unlock();
      if (master) master.gain.setTargetAtTime(muted ? 0 : 0.8, ctx.currentTime, 0.08);
    },
    adoptBgmFile() {
      if (!bgmStarted || !localFiles.bgm) return;
      if (bgmGain) { // redam pad sintesis lalu hentikan
        bgmGain.gain.setTargetAtTime(0, ctx.currentTime, 0.6);
        padOscs.forEach((o) => o.stop(ctx.currentTime + 3));
        padOscs = [];
        bgmFilter = null;
        bgmGain = null;
      }
      const a = localFiles.bgm;
      a.loop = true;
      a.volume = state.isSleeping ? 0.15 : 0.35;
      a.muted = muted;
      if (!muted && !document.hidden) a.play().catch(() => {});
    },
    chime(up) { // dipakai saat ganti mode siang/malam
      bell(up ? 659.25 : 392, 0.03);
      bell(up ? 880 : 329.63, 0.025, 0.15);
    },
    isMuted: () => muted,
    bubble(vol = 0.04) {
      const f = 380 + Math.random() * 520;
      tone(f, 0.12, { vol, slideTo: f * 1.7 });
    },
    splash() { noise(0.22, 1400, 0.07); tone(520, 0.1, { vol: 0.03, slideTo: 880 }); },
    eat() { this.bubble(0.05); tone(700, 0.1, { vol: 0.04, slideTo: 1100, delay: 0.07 }); },
    tap() { tone(170, 0.28, { type: 'triangle', vol: 0.2, slideTo: 60 }); noise(0.12, 380, 0.15, 'lowpass'); },
    poke(pitch = 600) { tone(pitch, 0.16, { type: 'triangle', vol: 0.06, slideTo: pitch * 1.5 }); },

    // Khas Hoshino
    pat() {
      if (voice('headpat')) return;
      noise(0.1, 300, 0.12, 'lowpass'); // tepukan lembut
      bell(783.99, 0.03);
      bell(987.77, 0.025, 0.12);
    },
    uhe() {
      if (voice('uhe')) return;
      if (!ctx || muted) return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator(), g = ctx.createGain();
      const l = ctx.createOscillator(), lg = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(560, t);
      o.frequency.exponentialRampToValueAtTime(420, t + 0.6); // turun malas: "uhe~"
      l.frequency.value = 7; lg.gain.value = 14;               // vibrato
      l.connect(lg).connect(o.frequency);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      o.connect(g).connect(master);
      o.start(t); l.start(t); o.stop(t + 0.7); l.stop(t + 0.7);
    },
    blip() { // bunyi kecil tiap dialog muncul
      for (let i = 0; i < 3; i++) {
        tone(300 + Math.random() * 80, 0.05, { type: 'triangle', vol: 0.025, delay: i * 0.07 });
      }
    },
  };
})();

const btnMute = document.getElementById('btn-mute');
const whaleTip = document.getElementById('whale-tip');
const IS_MOBILE = window.matchMedia('(max-width: 768px)').matches;

function renderMute() {
  if (!btnMute) return;
  const m = sfx.isMuted();
  btnMute.textContent = m ? '🔇' : '🔊';
  btnMute.setAttribute('aria-pressed', String(!m));
  btnMute.setAttribute('aria-label', m ? 'Nyalakan suara' : 'Matikan suara');
}
if (btnMute) btnMute.addEventListener('click', () => { sfx.toggle(); renderMute(); });

// Browser butuh gesture pertama untuk audio (dan izin gyro di iOS).
// capture: true supaya tidak terblokir stopPropagation milik paus/Hoshino.
document.addEventListener('pointerdown', () => {
  sfx.unlock();
  if (typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function') {
    DeviceOrientationEvent.requestPermission().catch(() => {});
  }
}, { capture: true, once: true });

document.addEventListener('visibilitychange', () => sfx.suspend(document.hidden));

/* =========================================================
   8. PARALLAX KEDALAMAN (MOUSE + GYRO HP)
   ========================================================= */
const parallax = { tx: 0, ty: 0, x: 0, y: 0 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

if (aquariumFrame) {
  aquariumFrame.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = aquariumFrame.getBoundingClientRect();
    parallax.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    parallax.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  aquariumFrame.addEventListener('pointerleave', () => { parallax.tx = 0; parallax.ty = 0; });
}

window.addEventListener('deviceorientation', (e) => {
  if (e.gamma == null || e.beta == null) return;
  parallax.tx = clamp(e.gamma / 25, -1, 1);
  parallax.ty = clamp((e.beta - 45) / 25, -1, 1);
});

function updateParallax() {
  const dx = parallax.tx - parallax.x;
  const dy = parallax.ty - parallax.y;
  if (Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) return; // hemat style write
  parallax.x += dx * 0.06;
  parallax.y += dy * 0.06;
  tank.style.setProperty('--px', parallax.x.toFixed(3));
  tank.style.setProperty('--py', parallax.y.toFixed(3));
}

/* =========================================================
   9. INTERAKSI SPESIFIK TIAP PAUS
   ========================================================= */
const WHALE_PROFILES = {
  shiroko: { name: 'Paus Shiroko', line: 'Tenang... tapi cepat.', glyph: '❄', count: 3, anim: 'poke-spin', pitch: 520, expr: 'happy',
             hoshino: 'Paus halo biru itu muter sendiri~ Shiroko-chan banget, uhe~' },
  ayane:   { name: 'Paus Ayane', line: 'Jangan kira aku tidak lihat.', glyph: '✦', count: 4, anim: 'poke-wiggle', pitch: 440, expr: 'uhe',
             hoshino: 'Kacamata merahnya berkilat... Ayane-chan lagi ngitung anggaran ya~' },
  serika:  { name: 'Paus Serika', line: 'Hah?! J-jangan tiba-tiba!', glyph: '!', cls: 'alert', count: 3, anim: 'poke-startle', pitch: 760, boost: 80, expr: 'surprised',
             hoshino: 'Serika-chan kaget terus kabur~ ekornya sampai kibas-kibas, uhe~' },
  nonomi:  { name: 'Paus Nonomi', line: 'Ehehe~ halo, Sensei.', glyph: '♥', count: 4, anim: 'poke-wiggle', pitch: 580, expr: 'happy',
             hoshino: 'Nonomi-chan senyum-senyum terus, jadi ikut hangat~' },
  yume:    { name: 'Paus Yume (Arwah)', line: 'Fuwa... aku di sini kok.', glyph: '✧', cls: 'spirit', count: 6, anim: 'poke-spirit', pitch: 330, expr: 'surprised',
             hoshino: 'Uwaa, aura arwahnya keluar! Yume-senpai jangan bikin kaget~' },
  cool:    { name: 'Paus Berkacamata', line: 'Hmph, gaya dulu.', glyph: '✦', count: 3, anim: 'poke-wiggle', pitch: 620, expr: 'happy',
             hoshino: 'Paus berkacamata pamer gaya~ lumayan keren, uhe~' },
  smol:    { name: 'Paus Mungil', line: 'Kecil-kecil cabe rawit!', glyph: '○', count: 5, anim: 'poke-startle', pitch: 880, expr: 'happy',
             hoshino: 'Yang kecil ini lincah banget, susah dipegang~' },
  pink:    { name: 'Paus Pink', line: 'Peluk virtual~', glyph: '♥', count: 5, anim: 'poke-wiggle', pitch: 700, expr: 'happy',
             hoshino: 'Si pink lagi manja, mirip yang minta dielus~ uhe~' },
  royal:   { name: 'Paus Royal', line: 'Mahkota ini bukan hiasan.', glyph: '♛', count: 3, anim: 'poke-spin', pitch: 400, expr: 'happy',
             hoshino: 'Paus bertopi itu berputar anggun... bangsawan laut, uhe~' },
};

function spawnGlyphs(x, y, glyph, count = 4, cls = '') {
  for (let i = 0; i < count; i++) {
    if (effectsLayer.childElementCount > 60) return; // batas partikel (hemat HP)
    const el = document.createElement('div');
    el.className = `glyph-particle ${cls}`;
    el.textContent = glyph;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--dx', `${(Math.random() - 0.5) * 60}px`);
    el.style.animationDelay = `${i * 70}ms`;
    effectsLayer.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}

let tipTimer = null;
function showWhaleTip(w, p) {
  if (!whaleTip) return;
  whaleTip.innerHTML = `<strong>${p.name}</strong><span>${p.line}</span>`;
  whaleTip.style.left = `${clamp(w.x + w.width / 2, 80, tank.clientWidth - 80)}px`;
  whaleTip.style.top = `${Math.max(46, w.y - 6)}px`;
  whaleTip.classList.remove('hidden');
  clearTimeout(tipTimer);
  tipTimer = setTimeout(() => whaleTip.classList.add('hidden'), 1900);
}

function onWhalePoke(w) {
  const p = WHALE_PROFILES[w.type];
  if (!p) return;
  const cx = w.x + w.width / 2;
  const cy = w.y + w.height / 2;

  ['poke-wiggle', 'poke-spin', 'poke-startle', 'poke-spirit'].forEach((c) => w.inner.classList.remove(c));
  void w.inner.offsetWidth;
  w.inner.classList.add(p.anim);
  w.inner.addEventListener('animationend', () => w.inner.classList.remove(p.anim), { once: true });

  createRipple(cx, cy);
  spawnGlyphs(cx, cy - w.height / 2, p.glyph, p.count, p.cls || '');
  showWhaleTip(w, p);
  sfx.poke(p.pitch);

  if (p.boost) { w.boost = p.boost; w.hoverTimer = 0; w.dir *= -1; }

  if (state.isSleeping) {
    wakeUpHoshino();
  } else {
    setHoshinoExpression(p.expr || 'happy', 1800);
    showSpeech(p.hoshino, 3200);
    resetIdleTimer();
  }
}

/* =========================================================
   10. POLISH: MODE MALAM, GELEMBUNG PAUS, HUD, KEYBOARD
   ========================================================= */
const tapGuide = document.querySelector('.tap-guide');
const btnNight = document.getElementById('btn-night');
let night = false;

function bump(el) {
  if (!el) return;
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}

function renderNight() {
  if (aquariumFrame) aquariumFrame.classList.toggle('night', night);
  if (!btnNight) return;
  btnNight.textContent = night ? '🌙' : '☀️';
  btnNight.setAttribute('aria-pressed', String(night));
  btnNight.setAttribute('aria-label', night ? 'Ganti ke mode siang' : 'Ganti ke mode malam');
}

if (btnNight) {
  btnNight.addEventListener('click', () => {
    night = !night;
    renderNight();
    sfx.chime(!night);
    if (state.isSleeping) {
      wakeUpHoshino();
    } else {
      setHoshinoExpression('happy', 1600);
      showSpeech(night
        ? 'Uhe~ mode malam... plankton bercahayanya cantik banget, Sensei~'
        : 'Pagi lagi ya~ airnya jadi terang hangat lagi~');
      resetIdleTimer();
    }
  });
}

// Gelembung kecil keluar dari "mulut" paus yang sedang santai
function spawnWhaleBubbles(w) {
  if (!bubblesLayer || document.hidden || state.isSleeping) return;
  if (bubblesLayer.childElementCount > 70) return; // batas partikel (hemat HP)
  const n = 2 + Math.floor(Math.random() * 2);
  const hx = w.x + (w.dir === 1 ? w.width * 0.82 : w.width * 0.18);
  for (let i = 0; i < n; i++) {
    const b = document.createElement('div');
    const size = 3 + Math.random() * 4;
    b.className = 'whale-bubble';
    b.style.width = `${size}px`;
    b.style.height = `${size}px`;
    b.style.left = `${hx + (Math.random() - 0.5) * 8}px`;
    b.style.top = `${w.y + w.height * 0.42}px`;
    b.style.animationDelay = `${i * 140}ms`;
    bubblesLayer.appendChild(b);
    b.addEventListener('animationend', () => b.remove());
  }
}

// Hoshino bisa di-headpat lewat keyboard (Enter / Spasi)
if (hoshinoDock) {
  hoshinoDock.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    hoshinoDock.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  });
}

/* =========================================================
   INIT
   ========================================================= */
function init() {
  initMarineSnow();

  // Sebar seluruh 9 paus tetap Abydos ke jalur ketinggian terpisah agar tidak bertumpuk
  FIXED_WHALE_ROSTER.forEach((type, idx) => {
    const laneRatio = (idx + 0.5) / FIXED_WHALE_ROSTER.length;
    const depth = idx % 2 === 0 ? 'front' : 'back';
    createFixedWhale(type, laneRatio, depth);
  });

  renderMute();
  renderNight();
  Object.values(HOSHINO_SPRITES).forEach((s) => { new Image().src = s; }); // preload agar swap ekspresi mulus
  state.whales.forEach((w) => {
    w.inner.addEventListener('pointerdown', (e) => { e.stopPropagation(); onWhalePoke(w); });
  });

  spawnGiantSilhouette();

  setInterval(spawnMicroBubbleStream, IS_MOBILE ? 600 : 320);
  setInterval(() => {
    if (!state.giantWhale && Math.random() > 0.4) {
      spawnGiantSilhouette();
    }
  }, 18000);

  resetIdleTimer();
  requestAnimationFrame(gameLoop);
}

init();