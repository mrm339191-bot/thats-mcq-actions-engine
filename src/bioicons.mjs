/**
 * Curated Anatomical & Clinical Vector Icons (Bioicons / Servier SMART Medical Art inspired)
 * Pure crisp SVG vector paths — zero embedded raster text so scaling to 3200x4400 Retina is 100% lossless.
 */

export const ORGAN_ICONS = {
  cardiology: {
    labelAr: "أمراض القلب والأوعية",
    labelEn: "Cardiology & Vascular",
    accent: "#E11D48",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="heartGrad" x1="20" y1="20" x2="100" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FB7185"/>
          <stop offset="100%" stop-color="#BE123C"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="54" fill="#FFF1F2" stroke="#FECDD3" stroke-width="2"/>
      <!-- Superior Vena Cava & Aortic Arch -->
      <path d="M44 22V42M54 18C54 18 74 16 78 34V45" stroke="#0284C7" stroke-width="6" stroke-linecap="round"/>
      <path d="M58 20C66 16 82 22 82 38" stroke="#E11D48" stroke-width="7" stroke-linecap="round"/>
      <!-- Anatomical Chambers -->
      <path d="M60 98C40 88 26 70 30 50C33 37 46 34 55 43C62 33 78 34 86 46C94 60 84 85 60 98Z" fill="url(#heartGrad)" stroke="#881337" stroke-width="2.5"/>
      <!-- Coronary Vessels -->
      <path d="M58 48C56 60 48 70 42 80M57 58C65 64 72 72 75 81" stroke="#FFE4E6" stroke-width="2.2" stroke-linecap="round"/>
      <!-- ECG Overlay Trace -->
      <path d="M22 66H40L45 56L51 78L58 44L64 72L69 62H98" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  pulmonology: {
    labelAr: "الجهاز التنفسي والصدرية",
    labelEn: "Pulmonology & Respiratory",
    accent: "#0284C7",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="2"/>
      <!-- Trachea & Main Bronchi -->
      <path d="M60 18V50M60 50L44 64M60 50L76 64" stroke="#0369A1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Left & Right Lung Lobes -->
      <path d="M52 36C36 36 22 56 22 80C22 92 32 96 46 94C52 93 54 88 54 78V42C54 38 53 36 52 36Z" fill="#38BDF8" fill-opacity="0.85" stroke="#0369A1" stroke-width="2.5"/>
      <path d="M68 36C84 36 98 56 98 80C98 92 88 96 74 94C68 93 66 88 66 78V42C66 38 67 36 68 36Z" fill="#38BDF8" fill-opacity="0.85" stroke="#0369A1" stroke-width="2.5"/>
      <!-- Bronchial Tree -->
      <path d="M44 64L34 72M44 64L42 80M76 64L86 72M76 64L78 80" stroke="#E0F2FE" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`
  },
  neurology: {
    labelAr: "المخ والأعصاب",
    labelEn: "Neurology & CNS",
    accent: "#7C3AED",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
      <!-- Cerebral Hemispheres -->
      <path d="M58 26C40 26 26 39 26 57C26 73 36 86 52 88V96H58V26Z" fill="#A78BFA" stroke="#5B21B6" stroke-width="2.5"/>
      <path d="M62 26C80 26 94 39 94 57C94 73 84 86 68 88V96H62V26Z" fill="#8B5CF6" stroke="#5B21B6" stroke-width="2.5"/>
      <!-- Gyri & Sulci -->
      <path d="M36 48C42 44 48 48 52 44M34 62C41 58 47 64 53 60M38 75C44 72 49 76 54 73" stroke="#EDE9FE" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M84 48C78 44 72 48 68 44M86 62C79 58 73 64 67 60M82 75C76 72 71 76 66 73" stroke="#EDE9FE" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`
  },
  nephrology: {
    labelAr: "الكلى والمسالك",
    labelEn: "Nephrology & Renal",
    accent: "#D97706",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2"/>
      <!-- Kidneys -->
      <path d="M46 32C31 30 22 44 24 62C26 80 37 90 48 86C54 84 54 74 49 68C45 63 45 55 50 50C55 45 54 33 46 32Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.5"/>
      <path d="M74 32C89 30 98 44 96 62C94 80 83 90 72 86C66 84 66 74 71 68C75 63 75 55 70 50C65 45 66 33 74 32Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.5"/>
      <!-- Renal Vessels & Ureters -->
      <path d="M48 60H72M50 64L55 98M70 64L65 98" stroke="#B45309" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`
  },
  hepatology: {
    labelAr: "الكبد والجهاز الهضمي",
    labelEn: "Hepatology & GI",
    accent: "#B45309",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#FEF3C7" stroke="#FCD34D" stroke-width="2"/>
      <!-- Liver Right & Left Lobes -->
      <path d="M24 46C24 36 36 32 58 34C80 36 96 42 96 52C96 64 78 74 60 80C42 86 24 88 24 70V46Z" fill="#D97706" stroke="#78350F" stroke-width="2.5"/>
      <!-- Falciform Ligament & Gallbladder -->
      <path d="M60 35V78" stroke="#FEF3C7" stroke-width="2.8" stroke-linecap="round"/>
      <ellipse cx="52" cy="82" rx="7" ry="10" fill="#16A34A" stroke="#14532D" stroke-width="2"/>
    </svg>`
  },
  gastroenterology: {
    labelAr: "الجهاز الهضمي",
    labelEn: "Gastroenterology",
    accent: "#EA580C",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#FFF7ED" stroke="#FED7AA" stroke-width="2"/>
      <path d="M50 22V38C50 44 62 42 72 48C86 56 88 76 74 88C60 98 36 92 34 76C32 66 40 60 46 62C52 64 52 72 60 72C68 72 70 62 62 56C54 50 42 52 42 38V22" fill="#FB923C" fill-opacity="0.85" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  hematology: {
    labelAr: "أمراض الدم والمناعة",
    labelEn: "Hematology & Oncology",
    accent: "#DC2626",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#FEF2F2" stroke="#FECACA" stroke-width="2"/>
      <!-- Biconcave RBCs -->
      <ellipse cx="46" cy="52" rx="20" ry="13" transform="rotate(-18 46 52)" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>
      <ellipse cx="46" cy="52" rx="9" ry="5" transform="rotate(-18 46 52)" fill="#FCA5A5"/>
      <ellipse cx="74" cy="72" rx="20" ry="13" transform="rotate(15 74 72)" fill="#DC2626" stroke="#991B1B" stroke-width="2.5"/>
      <ellipse cx="74" cy="72" rx="9" ry="5" transform="rotate(15 74 72)" fill="#FCA5A5"/>
      <!-- Leukocyte -->
      <circle cx="76" cy="40" r="11" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
      <circle cx="74" cy="39" r="4" fill="#3B82F6"/>
      <circle cx="79" cy="43" r="3" fill="#3B82F6"/>
    </svg>`
  },
  infectious: {
    labelAr: "الأمراض المعدية والميكروبيولوجي",
    labelEn: "Infectious Diseases & Microbiology",
    accent: "#059669",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="2"/>
      <circle cx="60" cy="60" r="22" fill="#10B981" stroke="#065F46" stroke-width="2.5"/>
      <path d="M60 26V38M60 82V94M26 60H38M82 60H94M36 36L44 44M76 76L84 84M84 36L76 44M44 76L36 84" stroke="#047857" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="53" cy="55" r="4" fill="#D1FAE5"/>
      <circle cx="67" cy="64" r="5" fill="#D1FAE5"/>
      <circle cx="57" cy="68" r="3" fill="#D1FAE5"/>
    </svg>`
  },
  pharmacology: {
    labelAr: "علم الأدوية والفارماكولوجي",
    labelEn: "Clinical Pharmacology",
    accent: "#0E7490",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#ECFEFF" stroke="#A5F3FC" stroke-width="2"/>
      <g transform="rotate(-35 60 60)">
        <rect x="38" y="26" width="44" height="68" rx="22" fill="#FFFFFF" stroke="#0E7490" stroke-width="3"/>
        <path d="M38 60H82V72C82 84.15 72.15 94 60 94C47.85 94 38 84.15 38 72V60Z" fill="#06B6D4"/>
      </g>
    </svg>`
  },
  endocrinology: {
    labelAr: "الغدد الصماء والسكري",
    labelEn: "Endocrinology & Metabolism",
    accent: "#0D9488",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#F0FDFA" stroke="#99F6E4" stroke-width="2"/>
      <!-- Thyroid Butterfly Lobes -->
      <path d="M60 54C52 54 48 34 38 36C28 38 26 62 34 78C40 88 50 84 56 70L60 64L64 70C70 84 80 88 86 78C94 62 92 38 82 36C72 34 68 54 60 54Z" fill="#14B8A6" stroke="#115E59" stroke-width="2.5"/>
      <path d="M54 24V46M66 24V46" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  orthopedics: {
    labelAr: "العظام والتشريح الحركي",
    labelEn: "Orthopedics & Anatomy",
    accent: "#475569",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <path d="M40 30C34 26 26 32 30 40C24 44 28 52 36 50L70 84C68 92 76 96 80 90C88 94 94 86 90 80C94 74 86 68 80 74L46 40C50 34 44 26 40 30Z" fill="#E2E8F0" stroke="#334155" stroke-width="2.5"/>
    </svg>`
  },
  general: {
    labelAr: "الطب السريري الشامل",
    labelEn: "Clinical Medicine & High-Yield",
    accent: "#0E7490",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="2"/>
      <!-- Stethoscope & DNA Cross -->
      <path d="M38 28V48C38 60 48 68 58 68C68 68 78 60 78 48V28" stroke="#0B1F3A" stroke-width="4" stroke-linecap="round"/>
      <path d="M58 68V82C58 92 68 96 78 92C86 88 88 78 88 72" stroke="#0E7490" stroke-width="4" stroke-linecap="round"/>
      <circle cx="88" cy="68" r="7" fill="#06B6D4" stroke="#0B1F3A" stroke-width="2.5"/>
      <path d="M58 40V54M51 47H65" stroke="#E11D48" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  }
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
