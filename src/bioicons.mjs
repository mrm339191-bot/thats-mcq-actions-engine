/**
 * Multi-Shaded 3D Anatomical Organs, Clinical Instruments & Pharmacology Mechanism SVGs
 * Inspired by First-Aid / Osmosis / Servier SMART Medical Art visual study charts.
 * Pure lossless vector SVG paths for Ultra-HD Retina (2880px+) rendering.
 */

export const HEADER_HEART_ECG_SVG = `<svg viewBox="0 0 185 88" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="hdrHeart" cx="38%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#FF758F"/>
      <stop offset="48%" stop-color="#E11D48"/>
      <stop offset="100%" stop-color="#881337"/>
    </radialGradient>
    <filter id="ecgGlow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#38BDF8" flood-opacity="0.85"/>
    </filter>
  </defs>
  <!-- 3D Glossy Heart -->
  <path d="M46 78C25 65 11 49 14 31C16 18 29 13 39 22C43 26 45 29 46 31C47 29 49 26 53 22C63 13 76 18 78 31C81 49 67 65 46 78Z"
        fill="url(#hdrHeart)" stroke="#FFE4E6" stroke-width="2"/>
  <!-- Specular Highlight -->
  <path d="M23 28C24 22 30 19 35 22" stroke="#FFF1F2" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
  <!-- Continuous ECG Trace -->
  <path d="M6 50H29L34 42L39 59L46 27L52 63L58 46L64 50H108L114 43L120 62L128 14L136 73L143 44L149 50H180"
        stroke="#BAE6FD" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#ecgGlow)"/>
  <path d="M6 50H29L34 42L39 59L46 27L52 63L58 46L64 50H108L114 43L120 62L128 14L136 73L143 44L149 50H180"
        stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const HEADER_BP_GAUGE_SVG = `<svg viewBox="0 0 110 92" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bezelGrad" x1="20" y1="8" x2="96" y2="84" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#E2E8F0"/>
      <stop offset="50%" stop-color="#94A3B8"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
    <radialGradient id="dialFace" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="85%" stop-color="#E2E8F0"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </radialGradient>
  </defs>
  <!-- Tubing connector -->
  <path d="M2 77H46C54 77 58 72 58 66" stroke="#CBD5E1" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M2 77H46C54 77 58 72 58 66" stroke="#F8FAFC" stroke-width="2" stroke-linecap="round"/>
  <!-- Metallic Gauge Bezel -->
  <circle cx="64" cy="44" r="37" fill="url(#bezelGrad)" stroke="#1E293B" stroke-width="2"/>
  <circle cx="64" cy="44" r="31" fill="url(#dialFace)" stroke="#475569" stroke-width="1.8"/>
  <!-- Dial Ticks -->
  <g stroke="#1E293B" stroke-width="2" stroke-linecap="round">
    <line x1="64" y1="17" x2="64" y2="22"/>
    <line x1="83" y1="25" x2="79" y2="29"/>
    <line x1="91" y1="44" x2="86" y2="44"/>
    <line x1="83" y1="63" x2="79" y2="59"/>
    <line x1="64" y1="71" x2="64" y2="66"/>
    <line x1="45" y1="63" x2="49" y2="59"/>
    <line x1="37" y1="44" x2="42" y2="44"/>
    <line x1="45" y1="25" x2="49" y2="29"/>
  </g>
  <!-- Red Warning Arc -->
  <path d="M77 23A25 25 0 0 1 88 44" stroke="#EF4444" stroke-width="3.2" stroke-linecap="round"/>
  <!-- Gauge Needle -->
  <path d="M64 44L78 28" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/>
  <circle cx="64" cy="44" r="4.2" fill="#0F172A"/>
  <circle cx="64" cy="44" r="1.8" fill="#F8FAFC"/>
</svg>`;

/**
 * Detailed Right-Column Multi-Shaded Anatomical & Clinical SVGs
 */
export const RIGHT_ORGAN_SVGS = {
  kidneys: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="kidGradL" cx="35%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#F87171"/>
        <stop offset="55%" stop-color="#DC2626"/>
        <stop offset="100%" stop-color="#7F1D1D"/>
      </radialGradient>
    </defs>
    <!-- Renal Artery & Vein Bridge -->
    <path d="M46 53H82" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M46 60H82" stroke="#2563EB" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Ureters -->
    <path d="M47 62C53 72 55 88 55 110" stroke="#D97706" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M81 62C75 72 73 88 73 110" stroke="#D97706" stroke-width="4.2" stroke-linecap="round"/>
    <!-- Left Kidney -->
    <path d="M42 18C23 16 11 33 13 56C15 79 28 94 43 90C51 88 52 77 46 69C41 62 41 51 47 44C53 37 52 19 42 18Z"
          fill="url(#kidGradL)" stroke="#7F1D1D" stroke-width="2.2"/>
    <path d="M23 32C20 42 20 56 23 68" stroke="#FCA5A5" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
    <!-- Right Kidney -->
    <path d="M86 18C105 16 117 33 115 56C113 79 100 94 85 90C77 88 76 77 82 69C87 62 87 51 81 44C75 37 76 19 86 18Z"
          fill="url(#kidGradL)" stroke="#7F1D1D" stroke-width="2.2"/>
    <path d="M104 32C107 42 107 56 104 68" stroke="#FCA5A5" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
  </svg>`,

  blood_vessel: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="arteryOuter" x1="18" y1="20" x2="112" y2="98" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FB7185"/>
        <stop offset="50%" stop-color="#E11D48"/>
        <stop offset="100%" stop-color="#881337"/>
      </linearGradient>
    </defs>
    <!-- 3D Muscular Artery Cylinder -->
    <path d="M24 72C36 45 64 24 104 12L118 36C86 48 64 66 54 94L24 72Z"
          fill="url(#arteryOuter)" stroke="#881337" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- Specular Vessel Highlight -->
    <path d="M42 58C56 40 77 27 104 18" stroke="#FFE4E6" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
    <!-- Cross-Section Cutaway Rings (Adventitia, Media, Intima, Lumen) -->
    <ellipse cx="39" cy="83" rx="22" ry="25" transform="rotate(-24 39 83)" fill="#FDA4AF" stroke="#881337" stroke-width="2.4"/>
    <ellipse cx="39" cy="83" rx="16.5" ry="19" transform="rotate(-24 39 83)" fill="#F43F5E" stroke="#BE123C" stroke-width="1.6"/>
    <ellipse cx="39" cy="83" rx="11" ry="13" transform="rotate(-24 39 83)" fill="#7F1D1D"/>
    <!-- Flowing RBCs inside lumen -->
    <ellipse cx="37" cy="81" rx="4.5" ry="2.8" transform="rotate(15 37 81)" fill="#EF4444"/>
    <ellipse cx="43" cy="87" rx="4" ry="2.5" transform="rotate(-20 43 87)" fill="#F87171"/>
  </svg>`,

  heart: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="anatHeart" cx="38%" cy="38%" r="65%">
        <stop offset="0%" stop-color="#FB7185"/>
        <stop offset="55%" stop-color="#DC2626"/>
        <stop offset="100%" stop-color="#7F1D1D"/>
      </radialGradient>
    </defs>
    <!-- Superior Vena Cava (Blue) -->
    <path d="M42 16V44" stroke="#2563EB" stroke-width="11" stroke-linecap="round"/>
    <path d="M42 16V44" stroke="#60A5FA" stroke-width="4" stroke-linecap="round"/>
    <!-- Aortic Arch & Branches (Red) -->
    <path d="M58 40C56 18 78 12 88 28C92 34 91 43 88 48" stroke="#B91C1C" stroke-width="12" stroke-linecap="round"/>
    <path d="M58 40C56 18 78 12 88 28" stroke="#F87171" stroke-width="4" stroke-linecap="round"/>
    <path d="M64 16V8M73 15L76 7M82 18L87 11" stroke="#DC2626" stroke-width="4.2" stroke-linecap="round"/>
    <!-- Pulmonary Trunk (Blue) -->
    <path d="M54 48C62 36 78 34 94 38" stroke="#1D4ED8" stroke-width="9.5" stroke-linecap="round"/>
    <!-- Right Auricle & Ventricles -->
    <path d="M64 108C40 98 24 76 28 53C31 39 45 36 56 44C66 35 86 38 95 53C103 68 90 96 64 108Z"
          fill="url(#anatHeart)" stroke="#7F1D1D" stroke-width="2.4"/>
    <!-- Coronary Sulcus & LAD Artery -->
    <path d="M58 48C59 64 52 80 46 94M59 63C69 68 77 77 81 87" stroke="#991B1B" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M57 48C58 64 51 80 45 94" stroke="#FECDD3" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`,

  bp_drop: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Gauge Stand -->
    <rect x="33" y="84" width="12" height="16" rx="2" fill="#475569"/>
    <path d="M18 106C18 99 26 96 39 96C52 96 60 99 60 106H18Z" fill="#1E3A8A" stroke="#0F172A" stroke-width="2"/>
    <!-- Dial Gauge -->
    <circle cx="39" cy="52" r="33" fill="#CBD5E1" stroke="#1E293B" stroke-width="2.5"/>
    <circle cx="39" cy="52" r="27" fill="#F8FAFC" stroke="#64748B" stroke-width="1.6"/>
    <g stroke="#1E293B" stroke-width="2" stroke-linecap="round">
      <line x1="39" y1="28" x2="39" y2="33"/>
      <line x1="56" y1="35" x2="52" y2="39"/>
      <line x1="63" y1="52" x2="58" y2="52"/>
      <line x1="56" y1="69" x2="52" y2="65"/>
      <line x1="22" y1="69" x2="26" y2="65"/>
      <line x1="15" y1="52" x2="20" y2="52"/>
      <line x1="22" y1="35" x2="26" y2="39"/>
    </g>
    <path d="M39 52L28 65" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/>
    <circle cx="39" cy="52" r="4" fill="#0F172A"/>
    <!-- Bold Downward Blue Arrow -->
    <path d="M96 24V76M96 86L79 66H113L96 86Z" fill="#2563EB"/>
    <rect x="89" y="22" width="14" height="46" rx="3" fill="#2563EB"/>
  </svg>`,

  lungs: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="lungGrad" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#FDA4AF"/>
        <stop offset="60%" stop-color="#F43F5E"/>
        <stop offset="100%" stop-color="#9F1239"/>
      </radialGradient>
    </defs>
    <!-- Trachea with Cartilage Rings -->
    <path d="M64 12V48M64 48L47 63M64 48L81 63" stroke="#0284C7" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M59 20H69M59 28H69M59 36H69" stroke="#E0F2FE" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Right & Left Lungs -->
    <path d="M54 30C35 30 16 54 16 84C16 98 28 104 46 100C54 98 56 91 56 80V38C56 33 55 30 54 30Z"
          fill="url(#lungGrad)" stroke="#881337" stroke-width="2.2"/>
    <path d="M74 30C93 30 112 54 112 84C112 98 100 104 82 100C74 98 72 91 72 80V38C72 33 73 30 74 30Z"
          fill="url(#lungGrad)" stroke="#881337" stroke-width="2.2"/>
    <!-- Bronchial Tree -->
    <path d="M47 63L33 73M47 63L42 84M81 63L95 73M81 63L86 84" stroke="#FFE4E6" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,

  brain: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="brainGrad" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#FBCFE8"/>
        <stop offset="55%" stop-color="#EC4899"/>
        <stop offset="100%" stop-color="#831843"/>
      </radialGradient>
    </defs>
    <!-- Brainstem & Cerebellum -->
    <path d="M66 78L72 108" stroke="#F9A8D4" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="88" cy="84" rx="18" ry="12" fill="#BE185D" stroke="#831843" stroke-width="2"/>
    <!-- Cerebral Cortex -->
    <path d="M22 64C14 52 18 32 34 24C44 16 64 14 82 20C102 26 114 44 108 62C104 74 90 78 74 78H38C28 78 25 70 22 64Z"
          fill="url(#brainGrad)" stroke="#831843" stroke-width="2.4"/>
    <!-- Sulci & Gyri -->
    <path d="M36 42C46 36 56 44 66 36M32 58C46 52 58 60 74 54M54 24C56 34 64 42 62 56M80 30C78 42 88 48 94 56"
          stroke="#831843" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
  </svg>`,

  liver: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="liverGrad" x1="16" y1="26" x2="110" y2="92" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#EA580C"/>
        <stop offset="55%" stop-color="#9A3412"/>
        <stop offset="100%" stop-color="#431407"/>
      </linearGradient>
    </defs>
    <path d="M16 42C16 28 34 24 64 27C92 30 114 38 112 50C110 64 86 76 62 84C38 92 16 96 16 74V42Z"
          fill="url(#liverGrad)" stroke="#431407" stroke-width="2.4"/>
    <!-- Falciform Ligament -->
    <path d="M64 28C61 46 60 64 63 83" stroke="#FED7AA" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Gallbladder -->
    <ellipse cx="51" cy="88" rx="8.5" ry="12" transform="rotate(-12 51 88)" fill="#16A34A" stroke="#14532D" stroke-width="2.2"/>
  </svg>`,

  stomach: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="stomGrad" cx="45%" cy="40%" r="65%">
        <stop offset="0%" stop-color="#FDBA74"/>
        <stop offset="60%" stop-color="#EA580C"/>
        <stop offset="100%" stop-color="#9A3412"/>
      </radialGradient>
    </defs>
    <path d="M54 12V30C54 38 68 35 82 43C100 54 102 80 84 95C66 108 34 100 30 80C27 68 37 60 45 63C53 66 53 76 63 76C73 76 76 63 66 55C56 47 43 50 43 32V12"
          fill="url(#stomGrad)" stroke="#7C2D12" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M74 52C82 60 82 76 70 86" stroke="#FFEDD5" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
  </svg>`,

  pancreas: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Duodenal C-Loop -->
    <path d="M46 32C24 32 18 54 24 76C28 92 44 98 56 92" stroke="#EA580C" stroke-width="11" stroke-linecap="round"/>
    <!-- Lobulated Golden Pancreas -->
    <path d="M42 54C36 54 32 62 36 70C42 80 58 76 76 68C94 60 112 52 112 44C112 36 94 38 76 44C58 50 48 54 42 54Z"
          fill="#FBBF24" stroke="#92400E" stroke-width="2.4"/>
    <!-- Main Pancreatic Duct -->
    <path d="M40 64C60 60 84 52 104 45" stroke="#FEF3C7" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,

  thyroid: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Trachea -->
    <rect x="55" y="14" width="18" height="90" rx="6" fill="#BAE6FD" stroke="#0369A1" stroke-width="2.2"/>
    <path d="M56 26H72M56 36H72M56 82H72M56 92H72" stroke="#0284C7" stroke-width="2.2"/>
    <!-- Butterfly Thyroid Lobes -->
    <path d="M64 56C54 56 49 34 37 36C24 38 22 68 32 84C39 95 52 90 59 74L64 66L69 74C76 90 89 95 96 84C106 68 104 38 91 36C79 34 74 56 64 56Z"
          fill="#F43F5E" stroke="#881337" stroke-width="2.4"/>
  </svg>`,

  bone: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 26C33 21 23 28 28 38C20 43 25 53 35 50L77 90C74 100 84 105 90 98C100 103 107 93 102 85C107 78 97 70 90 77L48 37C52 30 45 21 40 26Z"
          fill="#F8FAFC" stroke="#334155" stroke-width="2.8"/>
    <circle cx="35" cy="34" r="4" fill="#FCA5A5"/>
    <circle cx="92" cy="88" r="4" fill="#FCA5A5"/>
  </svg>`,

  blood_cells: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="46" cy="48" rx="24" ry="15" transform="rotate(-18 46 48)" fill="#EF4444" stroke="#991B1B" stroke-width="2.4"/>
    <ellipse cx="46" cy="48" rx="11" ry="6" transform="rotate(-18 46 48)" fill="#FCA5A5"/>
    <ellipse cx="78" cy="78" rx="24" ry="15" transform="rotate(14 78 78)" fill="#DC2626" stroke="#7F1D1D" stroke-width="2.4"/>
    <ellipse cx="78" cy="78" rx="11" ry="6" transform="rotate(14 78 78)" fill="#FCA5A5"/>
    <!-- Neutrophil -->
    <circle cx="88" cy="36" r="16" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
    <circle cx="84" cy="33" r="4.5" fill="#2563EB"/>
    <circle cx="93" cy="36" r="4" fill="#2563EB"/>
    <circle cx="87" cy="42" r="3.8" fill="#2563EB"/>
  </svg>`,

  uterus: `<svg viewBox="0 0 128 118" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Fallopian Tubes & Ovaries -->
    <path d="M48 36C28 28 14 38 16 54C17 62 24 64 28 58" stroke="#E11D48" stroke-width="6" stroke-linecap="round"/>
    <path d="M80 36C100 28 114 38 112 54C111 62 104 64 100 58" stroke="#E11D48" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="29" cy="58" rx="9" ry="6.5" fill="#FDE047" stroke="#A16207" stroke-width="2"/>
    <ellipse cx="99" cy="58" rx="9" ry="6.5" fill="#FDE047" stroke="#A16207" stroke-width="2"/>
    <!-- Uterine Fundus, Body & Cervix -->
    <path d="M44 36C44 26 84 26 84 36L74 82C72 92 71 102 64 102C57 102 56 92 54 82L44 36Z"
          fill="#FB7185" stroke="#881337" stroke-width="2.5"/>
    <path d="M54 42H74L67 80H61L54 42Z" fill="#BE123C" opacity="0.55"/>
  </svg>`
};

function escapeSvgText(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Inline Left-Column 3D Pharmacology / Mechanism Vector Diagrams
 * Matches `photo-8.jpg` (3D tablets, crossed-out `Ang I -> Ang II`, Y-shaped `AT1` receptor block, stamped `NTG` pill, ion channel).
 */
export function getLeftMechanismSvg(kind = "double_pills", rawLabel = "") {
  const k = String(kind || "").toLowerCase().trim();
  const label = String(rawLabel || "").trim();

  if (k === "pathway_block" || /pathway|convert|inhib|ang/i.test(k)) {
    const parts = label.includes("->")
      ? label.split("->").map((s) => s.trim())
      : label.includes("→")
        ? label.split("→").map((s) => s.trim())
        : [label.slice(0, 10) || "Step A", "Step B"];
    const topTxt = escapeSvgText((parts[0] || "Substrate").slice(0, 11));
    const botTxt = escapeSvgText((parts[1] || "Product").slice(0, 11));
    return `<svg viewBox="0 0 112 108" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="56" cy="54" r="44" fill="#FFFFFF" stroke="#DC2626" stroke-width="8"/>
      <text x="56" y="40" text-anchor="middle" fill="#0F172A" font-family="Inter, IBM Plex Sans, sans-serif" font-weight="800" font-size="15.5">${topTxt}</text>
      <text x="56" y="57" text-anchor="middle" fill="#334155" font-family="Inter, IBM Plex Sans, sans-serif" font-weight="800" font-size="14">↓</text>
      <text x="56" y="76" text-anchor="middle" fill="#0F172A" font-family="Inter, IBM Plex Sans, sans-serif" font-weight="800" font-size="15.5">${botTxt}</text>
      <line x1="25" y1="23" x2="87" y2="85" stroke="#DC2626" stroke-width="7.5" stroke-opacity="0.65" stroke-linecap="round"/>
    </svg>`;
  }

  if (k === "receptor_block" || /receptor|arb|at1|antag/i.test(k)) {
    const tag = escapeSvgText((label || "REC").slice(0, 6));
    return `<svg viewBox="0 0 112 108" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="yRec" x1="16" y1="14" x2="68" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#60A5FA"/>
          <stop offset="100%" stop-color="#1D4ED8"/>
        </linearGradient>
      </defs>
      <!-- Y-Shaped 3D Receptor -->
      <path d="M18 22L42 52V94C42 98 46 101 50 101C54 101 58 98 58 94V52L82 22C85 18 80 12 75 16L50 44L25 16C20 12 15 18 18 22Z"
            fill="url(#yRec)" stroke="#1E3A8A" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Red Block Cross X -->
      <path d="M68 42L88 62M88 42L68 62" stroke="#DC2626" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Target Receptor Tag Box -->
      <rect x="60" y="68" width="44" height="28" rx="6" fill="#FEF08A" stroke="#A16207" stroke-width="2.2"/>
      <text x="82" y="87" text-anchor="middle" fill="#111827" font-family="Inter, IBM Plex Sans, sans-serif" font-weight="900" font-size="15">${tag}</text>
    </svg>`;
  }

  if (k === "channel_block" || /channel|ion|ca2|na\+|k\+/i.test(k)) {
    const ion = escapeSvgText((label || "Ca2+").slice(0, 6));
    return `<svg viewBox="0 0 112 108" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Membrane Bilayer -->
      <line x1="8" y1="42" x2="104" y2="42" stroke="#94A3B8" stroke-width="3" stroke-dasharray="5 4"/>
      <line x1="8" y1="74" x2="104" y2="74" stroke="#94A3B8" stroke-width="3" stroke-dasharray="5 4"/>
      <!-- Ion Channel Subunits -->
      <rect x="26" y="28" width="22" height="58" rx="10" fill="#0EA5E9" stroke="#0369A1" stroke-width="2.4"/>
      <rect x="64" y="28" width="22" height="58" rx="10" fill="#0EA5E9" stroke="#0369A1" stroke-width="2.4"/>
      <!-- Pore Blockade Plug -->
      <rect x="42" y="22" width="28" height="18" rx="6" fill="#FDE047" stroke="#B45309" stroke-width="2.2"/>
      <text x="56" y="35" text-anchor="middle" fill="#111827" font-family="Inter, IBM Plex Sans, sans-serif" font-weight="900" font-size="11.5">${ion}</text>
      <path d="M47 52L65 68M65 52L47 68" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>
    </svg>`;
  }

  if (k === "stamped_tablet" || (label && label.length >= 2 && label.length <= 5 && k !== "double_pills")) {
    const code = escapeSvgText((label || "RX").toUpperCase().slice(0, 5));
    return `<svg viewBox="0 0 112 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-18 56 50)">
        <ellipse cx="56" cy="56" rx="42" ry="26" fill="#94A3B8" stroke="#475569" stroke-width="2.2"/>
        <ellipse cx="56" cy="48" rx="42" ry="26" fill="#F1F5F9" stroke="#64748B" stroke-width="2.2"/>
        <text x="56" y="54" text-anchor="middle" fill="#475569" font-family="Inter, IBM Plex Sans, sans-serif" font-weight="900" font-size="16" letter-spacing="1">${code}</text>
      </g>
    </svg>`;
  }

  if (k === "capsule" || k === "single_caplet") {
    return `<svg viewBox="0 0 112 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-32 56 48)">
        <rect x="16" y="32" width="80" height="36" rx="18" fill="#CBD5E1" stroke="#64748B" stroke-width="2.2"/>
        <rect x="16" y="27" width="80" height="36" rx="18" fill="#F8FAFC" stroke="#64748B" stroke-width="2.2"/>
        <line x1="56" y1="28" x2="56" y2="62" stroke="#94A3B8" stroke-width="2.2"/>
        <path d="M28 35H48" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  if (k === "microbe" || k === "bacteria") {
    return `<svg viewBox="0 0 112 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="28" width="64" height="40" rx="20" fill="#34D399" stroke="#065F46" stroke-width="2.5"/>
      <path d="M40 48C46 40 54 56 62 46C67 40 72 50 76 48" stroke="#064E3B" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M88 42C96 38 102 42 106 36M88 54C96 58 103 53 107 60" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;
  }

  // Default: `double_pills` (glossy 3D white scored tablet + glossy 3D amber scored tablet, just like Row 1 in photo-8.jpg)
  return `<svg viewBox="0 0 104 114" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Top White 3D Scored Tablet -->
    <g transform="rotate(-18 54 32)">
      <ellipse cx="54" cy="36" rx="28" ry="18" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
      <ellipse cx="54" cy="30" rx="28" ry="18" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>
      <line x1="34" y1="30" x2="74" y2="30" stroke="#94A3B8" stroke-width="2"/>
    </g>
    <!-- Bottom Golden-Orange 3D Scored Tablet -->
    <g transform="rotate(-22 54 84)">
      <ellipse cx="54" cy="88" rx="27" ry="17" fill="#D97706" stroke="#78350F" stroke-width="2"/>
      <ellipse cx="54" cy="82" rx="27" ry="17" fill="#FCD34D" stroke="#92400E" stroke-width="2"/>
      <line x1="35" y1="82" x2="73" y2="82" stroke="#B45309" stroke-width="2"/>
    </g>
  </svg>`;
}

export function resolveRightOrganSvg(key = "") {
  const k = String(key || "").toLowerCase().trim();
  if (RIGHT_ORGAN_SVGS[k]) return RIGHT_ORGAN_SVGS[k];
  if (/kidney|renal|nephro|diuret|uret/.test(k)) return RIGHT_ORGAN_SVGS.kidneys;
  if (/vessel|arter|vascul|ccb|ace|vein/.test(k)) return RIGHT_ORGAN_SVGS.blood_vessel;
  if (/bp|gauge|press|vasodil|emerg/.test(k)) return RIGHT_ORGAN_SVGS.bp_drop;
  if (/heart|cardio|sympath|beta|ecg/.test(k)) return RIGHT_ORGAN_SVGS.heart;
  if (/lung|pulmo|resp|bronch|asthma/.test(k)) return RIGHT_ORGAN_SVGS.lungs;
  if (/brain|neuro|cns|stroke|seiz/.test(k)) return RIGHT_ORGAN_SVGS.brain;
  if (/liver|hepat|bili/.test(k)) return RIGHT_ORGAN_SVGS.liver;
  if (/stomach|gastro|gi\b|ulcer|peptic/.test(k)) return RIGHT_ORGAN_SVGS.stomach;
  if (/pancrea|insul|diabet/.test(k)) return RIGHT_ORGAN_SVGS.pancreas;
  if (/thyroid|endo/.test(k)) return RIGHT_ORGAN_SVGS.thyroid;
  if (/uter|ovary|obstet|gyn|contracept|preg/.test(k)) return RIGHT_ORGAN_SVGS.uterus;
  if (/bone|ortho|joint/.test(k)) return RIGHT_ORGAN_SVGS.bone;
  if (/blood|hema|rbc|anem|coag/.test(k)) return RIGHT_ORGAN_SVGS.blood_cells;
  return RIGHT_ORGAN_SVGS.heart;
}

// Keep ORGAN_ICONS & resolveOrganIcon exported for backward compatibility & smoke tests
export const ORGAN_ICONS = {
  cardiology: { labelAr: "Cardiology", labelEn: "Cardiology & Vascular", accent: "#E11D48", svg: RIGHT_ORGAN_SVGS.heart },
  pulmonology: { labelAr: "Pulmonology", labelEn: "Pulmonology & Respiratory", accent: "#0284C7", svg: RIGHT_ORGAN_SVGS.lungs },
  neurology: { labelAr: "Neurology", labelEn: "Neurology & CNS", accent: "#7C3AED", svg: RIGHT_ORGAN_SVGS.brain },
  nephrology: { labelAr: "Nephrology", labelEn: "Nephrology & Renal", accent: "#D97706", svg: RIGHT_ORGAN_SVGS.kidneys },
  hepatology: { labelAr: "Hepatology", labelEn: "Hepatology & GI", accent: "#B45309", svg: RIGHT_ORGAN_SVGS.liver },
  gastroenterology: { labelAr: "Gastroenterology", labelEn: "Gastroenterology", accent: "#EA580C", svg: RIGHT_ORGAN_SVGS.stomach },
  hematology: { labelAr: "Hematology", labelEn: "Hematology & Oncology", accent: "#DC2626", svg: RIGHT_ORGAN_SVGS.blood_cells },
  infectious: { labelAr: "Infectious Diseases", labelEn: "Infectious Diseases & Microbiology", accent: "#059669", svg: getLeftMechanismSvg("microbe") },
  pharmacology: { labelAr: "Pharmacology", labelEn: "Clinical Pharmacology", accent: "#0E7490", svg: getLeftMechanismSvg("double_pills") },
  endocrinology: { labelAr: "Endocrinology", labelEn: "Endocrinology & Metabolism", accent: "#0D9488", svg: RIGHT_ORGAN_SVGS.thyroid },
  orthopedics: { labelAr: "Orthopedics", labelEn: "Orthopedics & Anatomy", accent: "#475569", svg: RIGHT_ORGAN_SVGS.bone },
  general: { labelAr: "Clinical Medicine", labelEn: "Clinical Medicine & High-Yield", accent: "#0E7490", svg: RIGHT_ORGAN_SVGS.heart }
};

export function resolveOrganIcon(organOrSpecialty = "") {
  const key = String(organOrSpecialty || "").toLowerCase().trim();
  if (ORGAN_ICONS[key]) return ORGAN_ICONS[key];
  if (/cardio|heart|ecg|vascular|قلب/.test(key)) return ORGAN_ICONS.cardiology;
  if (/pulmo|lung|resp|chest|صدر|تنفس|رئة/.test(key)) return ORGAN_ICONS.pulmonology;
  if (/neuro|brain|cns|stroke|أعصاب|مخ/.test(key)) return ORGAN_ICONS.neurology;
  if (/nephro|renal|kidney|uro|كلى|كلية|مسالك/.test(key)) return ORGAN_ICONS.nephrology;
  if (/hepato|liver|biliary|كبد/.test(key)) return ORGAN_ICONS.hepatology;
  if (/gastro|gi\b|stomach|colon|هضم|معدة/.test(key)) return ORGAN_ICONS.gastroenterology;
  if (/hema|blood|anemia|onco|leuk|دم|أورام/.test(key)) return ORGAN_ICONS.hematology;
  if (/infect|micro|bacter|vir|sepsis|معدي|بكتير|فيروس/.test(key)) return ORGAN_ICONS.infectious;
  if (/pharm|drug|tox|دواء|أدوية|فارما/.test(key)) return ORGAN_ICONS.pharmacology;
  if (/endo|thyroid|diabet|غدد|سكر/.test(key)) return ORGAN_ICONS.endocrinology;
  if (/ortho|bone|anat|musc|عظام|تشريح/.test(key)) return ORGAN_ICONS.orthopedics;
  return ORGAN_ICONS.general;
}
