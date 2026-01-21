import { CityCode, WardCode } from "@workspace/types";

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
