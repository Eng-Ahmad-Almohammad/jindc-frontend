import { CityCode, MapColors, WardCode } from "@/types";

export const GOVERNORATE: Record<
  CityCode,
  {
    ar: string;
    en: string;
    code: CityCode;
    coords: [number, number]; // [lng, lat]
    zoom: number;
    // Population growth data
    growthRate: number; // D6: معدل النمو (e.g., 0.019)
    populationEndOf2024: number; // D7: عدد السكان نهاية 2024 (e.g., 4,920,081)
    // Governorate statistics
    area: number; // Area in km²
    population: number; // Current population
    density: number; // Population density (people/km²)
    unemploymentRate: number; // Unemployment rate percentage
    water: number; // Water supply share (liters per day)
  }
> = {
  "JO-AJ": {
    ar: "عجلون",
    en: "Ajloun",
    code: "JO-AJ",
    coords: [35.7371, 32.3225],
    zoom: 9.0,
    growthRate: 0.019,
    populationEndOf2024: 216230,
    area: 420,
    population: 212500,
    density: 506.4,
    unemploymentRate: 21.4,
    water: 85.1,
  },
  "JO-AM": {
    ar: "عمان",
    en: "Amman",
    code: "JO-AM",
    coords: [36.4467, 31.5571],
    zoom: 6.8,
    growthRate: 0.019,
    populationEndOf2024: 4920081,
    area: 7579,
    population: 4834500,
    density: 637.9,
    unemploymentRate: 21.2,
    water: 125.4,
  },
  "JO-AQ": {
    ar: "العقبة",
    en: "Aqaba",
    code: "JO-AQ",
    coords: [35.4405, 29.9355],
    zoom: 6.2,
    growthRate: 0.023,
    populationEndOf2024: 245205,
    area: 6905,
    population: 227000,
    density: 32.9,
    unemploymentRate: 18.5,
    water: 302.9,
  },
  "JO-AT": {
    ar: "الطفيلة",
    en: "Tafilah",
    code: "JO-AT",
    coords: [35.7081, 30.7808],
    zoom: 8.0,
    growthRate: 0.019,
    populationEndOf2024: 118233,
    area: 2210,
    population: 116200,
    density: 52.6,
    unemploymentRate: 23.3,
    water: 202.8,
  },
  "JO-AZ": {
    ar: "الزرقاء",
    en: "Zarqa",
    code: "JO-AZ",
    coords: [36.7514, 31.9178],
    zoom: 6.7,
    growthRate: 0.019,
    populationEndOf2024: 1675724,
    area: 4761,
    population: 1646600,
    density: 345.8,
    unemploymentRate: 21.1,
    water: 103,
  },
  "JO-BA": {
    ar: "البلقاء",
    en: "Balqa",
    code: "JO-BA",
    coords: [35.6115, 31.9592],
    zoom: 7.5,
    growthRate: 0.019,
    populationEndOf2024: 603670,
    area: 1120,
    population: 593200,
    density: 529.5,
    unemploymentRate: 23.3,
    water: 242.5,
  },
  "JO-IR": {
    ar: "إربد",
    en: "Irbid",
    code: "JO-IR",
    coords: [35.7971, 32.4869],
    zoom: 7.8,
    growthRate: 0.019,
    populationEndOf2024: 2173212,
    area: 1572,
    population: 2135400,
    density: 1358.6,
    unemploymentRate: 23.8,
    water: 77.6,
  },
  "JO-JA": {
    ar: "جرش",
    en: "Jerash",
    code: "JO-JA",
    coords: [35.8348, 32.2723],
    zoom: 8.7,
    growthRate: 0.019,
    populationEndOf2024: 291035,
    area: 410,
    population: 286000,
    density: 697.9,
    unemploymentRate: 22.1,
    water: 84.3,
  },
  "JO-KA": {
    ar: "الكرك",
    en: "Karak",
    code: "JO-KA",
    coords: [35.8526, 31.0871],
    zoom: 7.3,
    growthRate: 0.019,
    populationEndOf2024: 388691,
    area: 3495,
    population: 381900,
    density: 109.3,
    unemploymentRate: 20.7,
    water: 157.8,
  },
  "JO-MA": {
    ar: "المفرق",
    en: "Mafraq",
    code: "JO-MA",
    coords: [37.6031, 32.3164],
    zoom: 5.8,
    growthRate: 0.019,
    populationEndOf2024: 675178,
    area: 26551,
    population: 663400,
    density: 25,
    unemploymentRate: 24.3,
    water: 150.3,
  },
  "JO-MD": {
    ar: "مادبا",
    en: "Madaba",
    code: "JO-MD",
    coords: [35.6811, 31.6535],
    zoom: 8.0,
    growthRate: 0.019,
    populationEndOf2024: 232259,
    area: 940,
    population: 228200,
    density: 242.8,
    unemploymentRate: 21,
    water: 134.5,
  },
  "JO-MN": {
    ar: "معان",
    en: "Maan",
    code: "JO-MN",
    coords: [36.5682, 30.2933],
    zoom: 5.8,
    growthRate: 0.019,
    populationEndOf2024: 194516,
    area: 32832,
    population: 191100,
    density: 5.8,
    unemploymentRate: 23.5,
    water: 222.2,
  },
};

// Theme colors
export const getMapColors = ({
  isDark,
}: {
  isDark: boolean;
  fillColor: string;
}): MapColors => ({
  background: isDark ? "#262b2a" : "#ffffff", // Dark gray vs light gray
  jordanFill: isDark ? "#EAD0CC52" : "#b5b5b5", // Lighter blue for dark mode
  borderColor: isDark ? "#C1E8E4" : "#236962", // Dark gray vs black
  shadowColor: isDark ? "#000000" : "#adadad", // Shadow color for glow effect
  textColor: isDark ? "#F9FAFB" : "#1f2937", // Light vs dark text
  textHalo: isDark ? "#1F2937" : "#ffffff", // Dark vs light halo
  hoverFill: isDark ? "#DBEAFE" : "#5e5e5e", // Darker blue vs light blue
  selectedFill: isDark ? "#DBEAFE" : "#434343", // Darker blue vs light blue
});

export const governorateNeighborsMapping: Record<
  CityCode,
  { ar: string; en: string; code: CityCode }[]
> = {
  "JO-AJ": [
    GOVERNORATE["JO-IR"],
    GOVERNORATE["JO-JA"],
    GOVERNORATE["JO-BA"],
    GOVERNORATE["JO-AM"],
  ],
  "JO-AM": [
    GOVERNORATE["JO-BA"],
    GOVERNORATE["JO-MD"],
    GOVERNORATE["JO-AZ"],
    GOVERNORATE["JO-MA"],
    GOVERNORATE["JO-AQ"],
    GOVERNORATE["JO-MN"],
    GOVERNORATE["JO-AT"],
    GOVERNORATE["JO-JA"],
    GOVERNORATE["JO-AJ"],
    GOVERNORATE["JO-KA"],
  ],
  "JO-AQ": [GOVERNORATE["JO-MN"]],
  "JO-AT": [GOVERNORATE["JO-KA"], GOVERNORATE["JO-MN"]],
  "JO-AZ": [
    GOVERNORATE["JO-AM"],
    GOVERNORATE["JO-MA"],
    GOVERNORATE["JO-BA"],
    GOVERNORATE["JO-JA"],
  ],
  "JO-BA": [
    GOVERNORATE["JO-AM"],
    GOVERNORATE["JO-MD"],
    GOVERNORATE["JO-BA"],
    GOVERNORATE["JO-JA"],
    GOVERNORATE["JO-KA"],
    GOVERNORATE["JO-AT"],
    GOVERNORATE["JO-AZ"],
  ],
  "JO-IR": [GOVERNORATE["JO-JA"], GOVERNORATE["JO-AJ"], GOVERNORATE["JO-MA"]],
  "JO-JA": [GOVERNORATE["JO-AJ"], GOVERNORATE["JO-IR"]],
  "JO-KA": [
    GOVERNORATE["JO-AT"],
    GOVERNORATE["JO-MN"],
    GOVERNORATE["JO-AT"],
    GOVERNORATE["JO-AM"],
    GOVERNORATE["JO-MD"],
    GOVERNORATE["JO-BA"],
  ],
  "JO-MA": [GOVERNORATE["JO-AQ"], GOVERNORATE["JO-KA"], GOVERNORATE["JO-AT"]],
  "JO-MD": [GOVERNORATE["JO-AM"], GOVERNORATE["JO-KA"]],
  "JO-MN": [GOVERNORATE["JO-AM"], GOVERNORATE["JO-IR"], GOVERNORATE["JO-AZ"]],
};

export const GOVERNORATE_MAIN_WARD: Record<
  WardCode,
  {
    ar: string;
    en: string;
  }
> = {
  // Ajloun (JO-AJ)
  "JO-AJ-QASABET": { ar: "قصبة عجلون", en: "Qasabet Ajloun" },
  "JO-AJ-KOFRANJAH": { ar: "كفرنجة", en: "Kofranjah" },

  // Amman (JO-AM)
  "JO-AM-QASABET": { ar: "قصبة عمان", en: "Qasabet Amman" },
  "JO-AM-MARKA": { ar: "ماركا", en: "Marka" },
  "JO-AM-JAMIAH": { ar: "الجامعة", en: "Jami'ah" },
  "JO-AM-QUAISMEH": { ar: "القويسمة", en: "Quaismeh" },
  "JO-AM-WADI_ESSIER": { ar: "وادي السير", en: "Wadi Essier" },
  "JO-AM-NAOOR": { ar: "ناعور", en: "Na'oor" },
  "JO-AM-SAHEB": { ar: "سحاب", en: "Sahab" },
  "JO-AM-JIZEH": { ar: "الجِيزة", en: "Jizeh" },
  "JO-AM-MOWAQQAR": { ar: "الموقر", en: "Mowaqqar" },

  // Aqaba (JO-AQ)
  "JO-AQ-QASABET": { ar: "قصبة العقبة", en: "Qasabet Aqaba" },
  "JO-AQ-QUWAYRA": { ar: "القويرة", en: "Al-Quwayra" },

  // Tafilah (JO-AT)
  "JO-AT-QASABET": { ar: "قصبة الطفيلة", en: "Qasabet Tafilah" },
  "JO-AT-HASA": { ar: "الحسا", en: "Al-Hasa" },
  "JO-AT-BIRSAYRA": { ar: "بصيرا", en: "Birsayra" },

  // Zarqa (JO-AZ)
  "JO-AZ-QASABET": { ar: "قصبة الزرقاء", en: "Qasabet Zarqa" },
  "JO-AZ-RUSSEIFA": { ar: "الرصيفة", en: "Russeifa" },
  "JO-AZ-HASHEMIYAH": { ar: "الهاشمية", en: "Al-Hashemiyah" },

  // Balqa (JO-BA)
  "JO-BA-QASABET": { ar: "قصبة السلط", en: "Qasabet Salt" },
  "JO-BA-AIN_BASHA": { ar: "عين الباشا", en: "Ain Al-Basha" },
  "JO-BA-DAIR_ALLA": { ar: "دير علا", en: "Dair Alla" },
  "JO-BA-SHUNAH_JANOUBIYAH": {
    ar: "الشونة الجنوبية",
    en: "Ash-Shunah al-Janubiyah",
  },
  "JO-BA-MAHES_FUHAIS": { ar: "ماحص والفحيص", en: "Mahes and Fuhais" },

  // Irbid (JO-IR)
  "JO-IR-QASABET": { ar: "قصبة إربد", en: "Qasabet Irbid" },
  "JO-IR-RAMTHA": { ar: "الرمثا", en: "Al-Ramtha" },
  "JO-IR-AGHWAR_SHAMALIYYEH": {
    ar: "الأغوار الشمالية",
    en: "Al-Aghwar Shamaliyyeh",
  },
  "JO-IR-BANI_KINANAH": { ar: "بني كنانة", en: "Bani Kinanah" },
  "JO-IR-BANI_OBEID": { ar: "بني عبيد", en: "Bani Obeid" },
  "JO-IR-KOURAH": { ar: "الكورة", en: "Kourah" },
  "JO-IR-MAZAR_SHAMALIY": { ar: "المزار الشمالي", en: "Mazar Shamaliyyeh" },
  "JO-IR-TAYYBEH": { ar: "الطيبة", en: "Tayybeh" },
  "JO-IR-WASTIYYEH": { ar: "الوسطية", en: "Wastiyyeh" },

  // Jerash (JO-JA)
  "JO-JA-QASABET": { ar: "قصبة جرش", en: "Qasabet Jerash" },
  "JO-JA-ALMYRAD": { ar: "المعراض", en: "Almyrad" },

  // Karak (JO-KA)
  "JO-KA-QASABET": { ar: "قصبة الكرك", en: "Qasabet Karak" },
  "JO-KA-QASR": { ar: "القصر", en: "Al-Qasr" },
  "JO-KA-MAZAR_JANOUBIY": { ar: "المزار الجنوبي", en: "Al-Mazar al-Janubiyya" },
  "JO-KA-QATRANEH": { ar: "القطرانة", en: "Qatraneh" },
  "JO-KA-AYY": { ar: "عي", en: "Ayy'" },
  "JO-KA-FAQU": { ar: "فقوع", en: "Faqqu'" },
  "JO-KA-AGHWAR_JANOUBIYAH": {
    ar: "الأغوار الجنوبية",
    en: "Aghwar Janoobiyah",
  },
  "JO-KA-MUAB": { ar: "لواء مؤاب", en: "Mo'ab District" },

  // Mafraq (JO-MA)
  "JO-MA-QASABET": { ar: "قصبة المفرق", en: "Qasabet Mafraq" },
  "JO-MA-RUWAYSHEED": { ar: "الرويشد", en: "Ar-Ruwayshid" },
  "JO-MA-BADIYAH_GHARBIYAH": { ar: "البادية الغربية", en: "Badiah Gharbiyah" },
  "JO-MA-BADIYAH_SHAMALIYAH": {
    ar: "البادية الشمالية",
    en: "Badiah Shamaliyah",
  },
  "JO-MA-BALAMA": { ar: "بلعما", en: "Balama" },

  // Madaba (JO-MD)
  "JO-MD-QASABET": { ar: "قصبة مادبا", en: "Qasabet Madaba" },
  "JO-MD-DHIBAN": { ar: "ذيبان", en: "Dhiban" },

  // Ma'an (JO-MN)
  "JO-MN-HUSAYNIYYA": { ar: "الحسينية", en: "Al-Husayniyya" },
  "JO-MN-SHOUBAK": { ar: "الشوبك", en: "Shoubak" },
  "JO-MN-QASABET": { ar: "قصبة معان", en: "Qasabet Ma'an" },
  "JO-MN-PETRA": { ar: "البتراء", en: "Petra" },
};

export const governorateMainWardsMapping: Record<
  CityCode,
  { ar: string; en: string }[]
> = {
  "JO-AJ": [
    GOVERNORATE_MAIN_WARD["JO-AJ-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-AJ-KOFRANJAH"]!,
  ],
  "JO-AM": [
    GOVERNORATE_MAIN_WARD["JO-AM-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-AM-MARKA"]!,
    GOVERNORATE_MAIN_WARD["JO-AM-JAMIAH"]!,
    GOVERNORATE_MAIN_WARD["JO-AM-QUAISMEH"]!,
    GOVERNORATE_MAIN_WARD["JO-AM-WADI_ESSIER"]!,
    GOVERNORATE_MAIN_WARD["JO-AM-NAOOR"]!,
    GOVERNORATE_MAIN_WARD["JO-AM-SAHEB"]!,
    GOVERNORATE_MAIN_WARD["JO-AM-JIZEH"]!,
    GOVERNORATE_MAIN_WARD["JO-AM-MOWAQQAR"]!,
  ],
  "JO-AQ": [
    GOVERNORATE_MAIN_WARD["JO-AQ-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-AQ-QUWAYRA"]!,
  ],
  "JO-AT": [
    GOVERNORATE_MAIN_WARD["JO-AT-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-AT-HASA"]!,
    GOVERNORATE_MAIN_WARD["JO-AT-BIRSAYRA"]!,
  ],
  "JO-AZ": [
    GOVERNORATE_MAIN_WARD["JO-AZ-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-AZ-RUSSEIFA"]!,
    GOVERNORATE_MAIN_WARD["JO-AZ-HASHEMIYAH"]!,
  ],
  "JO-BA": [
    GOVERNORATE_MAIN_WARD["JO-BA-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-BA-AIN_BASHA"]!,
    GOVERNORATE_MAIN_WARD["JO-BA-DAIR_ALLA"]!,
    GOVERNORATE_MAIN_WARD["JO-BA-SHUNAH_JANOUBIYAH"]!,
    GOVERNORATE_MAIN_WARD["JO-BA-MAHES_FUHAIS"]!,
  ],
  "JO-IR": [
    GOVERNORATE_MAIN_WARD["JO-IR-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-IR-RAMTHA"]!,
    GOVERNORATE_MAIN_WARD["JO-IR-AGHWAR_SHAMALIYYEH"]!,
    GOVERNORATE_MAIN_WARD["JO-IR-BANI_KINANAH"]!,
    GOVERNORATE_MAIN_WARD["JO-IR-BANI_OBEID"]!,
    GOVERNORATE_MAIN_WARD["JO-IR-KOURAH"]!,
    GOVERNORATE_MAIN_WARD["JO-IR-MAZAR_SHAMALIY"]!,
    GOVERNORATE_MAIN_WARD["JO-IR-TAYYBEH"]!,
    GOVERNORATE_MAIN_WARD["JO-IR-WASTIYYEH"]!,
  ],
  "JO-JA": [GOVERNORATE_MAIN_WARD["JO-JA-QASABET"]!],
  "JO-KA": [
    GOVERNORATE_MAIN_WARD["JO-KA-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-KA-QASR"]!,
    GOVERNORATE_MAIN_WARD["JO-KA-MAZAR_JANOUBIY"]!,
    GOVERNORATE_MAIN_WARD["JO-KA-QATRANEH"]!,
    GOVERNORATE_MAIN_WARD["JO-KA-AYY"]!,
    GOVERNORATE_MAIN_WARD["JO-KA-FAQU"]!,
    GOVERNORATE_MAIN_WARD["JO-KA-AGHWAR_JANOUBIYAH"]!,
  ],
  "JO-MA": [
    GOVERNORATE_MAIN_WARD["JO-MA-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-MA-RUWAYSHEED"]!,
    GOVERNORATE_MAIN_WARD["JO-MA-BADIYAH_GHARBIYAH"]!,
    GOVERNORATE_MAIN_WARD["JO-MA-BADIYAH_SHAMALIYAH"]!,
  ],
  "JO-MD": [
    GOVERNORATE_MAIN_WARD["JO-MD-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-MD-DHIBAN"]!,
  ],
  "JO-MN": [
    GOVERNORATE_MAIN_WARD["JO-MN-QASABET"]!,
    GOVERNORATE_MAIN_WARD["JO-MN-HASA"]!,
    GOVERNORATE_MAIN_WARD["JO-MN-JAFR"]!,
    GOVERNORATE_MAIN_WARD["JO-MN-PETRA"]!,
    GOVERNORATE_MAIN_WARD["JO-MN-HUSAYNIYYA"]!,
    GOVERNORATE_MAIN_WARD["JO-MN-SHOUBAK"]!,
  ],
};
