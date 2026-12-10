// ═══════════════════════════════════════════════════════════════
// प्रकृति पथ — पुस्तकें और उत्पाद (homepage के "पुस्तकें" हिस्से में दिखते हैं)
//
// नया उत्पाद जोड़ना हो तो नीचे की सूची में एक और { … } जोड़ दें।
//   image : फोटो का नाम (public/images में रखी फोटो), जैसे "/images/diary-cover.webp"
//   buy   : कहाँ से खरीदें — Amazon / Flipkart / किसी भी वेबसाइट का लिंक
//   whatsapp: true → "WhatsApp पर order करें" बटन (जब तक online लिंक न हो)
//   soon  : true → "जल्द आ रही है" दिखेगा, कोई बटन नहीं
//   price : कीमत (जैसे "₹100") — पता न हो तो खाली छोड़ दें
// ═══════════════════════════════════════════════════════════════

export const WHATSAPP = "918797617430";

export const shopText = {
  hi: {
    eyebrow: "पुस्तकें और उत्पाद",
    title: "प्रकृति पथ — आपके साथ, आपके घर तक",
    lead: "पुस्तकें, अभ्यास डायरी और जप-ध्यान की सामग्री — जो आपको पसंद आए, सीधे वहीं से order करें।",
    buyOn: (s) => `${s} पर खरीदें`,
    whatsapp: "WhatsApp पर order करें",
    waMsg: (name) => `नमस्कार 🙏 मैं "${name}" order करना चाहता/चाहती हूँ। कृपया जानकारी दें।`,
    soon: "जल्द आ रही है",
    mrp: "MRP",
    programs: "कार्यक्रम",
  },
  en: {
    eyebrow: "Books & Products",
    title: "Prakriti Path — with you, at your doorstep",
    lead: "Books, a practice diary and japa-meditation essentials — order whatever you like directly from the store.",
    buyOn: (s) => `Buy on ${s}`,
    whatsapp: "Order on WhatsApp",
    waMsg: (name) => `Namaste 🙏 I would like to order "${name}". Please share the details.`,
    soon: "Coming soon",
    mrp: "MRP",
    programs: "Programmes",
  },
};

export const products = [
  {
    key: "jeevanpath",
    image: "/images/book-1.webp",
    price: "",
    hi: {
      type: "पुस्तक",
      title: "प्रकृति पथ — अपनी प्रकृति, अपना जीवन पथ",
      sub: "अमरेश कुमार रुद्र",
      text: "अपनी प्रकृति को पहचानने और उसी के अनुसार जीवन की दिशा चुनने की पुस्तक — प्रकृति पथ का मूल विचार।",
    },
    en: {
      type: "Book",
      title: "Prakriti Path — Your Nature, Your Life Path",
      sub: "Amresh Kumar Rudra",
      text: "A book on recognising your own nature and choosing your life's direction in tune with it — the core idea of Prakriti Path.",
    },
    buy: [
      { label: "Amazon", href: "https://www.amazon.in/dp/9347263729" },
      { label: "Flipkart", href: "https://www.flipkart.com/prakriti-path-apni-apna-jeevan/p/itmba3c807d22d37" },
    ],
  },
  {
    key: "yatra",
    image: "/images/book-2.webp",
    price: "",
    hi: {
      type: "पुस्तक",
      title: "प्रकृति पथ — स्वयं तक लौटने की एक यात्रा",
      sub: "अमरेश कुमार रुद्र",
      text: "मन को अनावश्यक दुख से बचाने, बातों को व्यक्तिगत न लेने और स्वयं को समझने की एक सरल, विचारशील पुस्तक।",
    },
    en: {
      type: "Book",
      title: "Prakriti Path — A Journey Back to the Self",
      sub: "Amresh Kumar Rudra",
      text: "A simple, reflective book on freeing the mind from needless sorrow, not taking things personally, and understanding yourself.",
    },
    buy: [{ label: "Amazon", href: "https://www.amazon.in/dp/9379001673" }],
  },
  {
    key: "diary",
    image: "/images/diary-cover.webp",
    price: "₹100",
    hi: {
      type: "अभ्यास डायरी",
      title: "प्रकृति पथ — अपनी प्रकृति, अपना जीवन पथ",
      sub: "30 दिन की आत्म-खोज अभ्यास डायरी",
      text: "30 दिन, 30 सरल अभ्यास — स्वयं की पहचान, भावनात्मक संतुलन, जीवन की दिशा, संबंध और बेहतर आदतों के लिए रोज़ का एक पन्ना।",
    },
    en: {
      type: "Practice Diary",
      title: "Prakriti Path — Your Nature, Your Life Path",
      sub: "A 30-day self-discovery practice diary",
      text: "30 days, 30 simple practices — one page a day for self-awareness, emotional balance, life direction, relationships and better habits.",
    },
    whatsapp: true,
    buy: [],
  },
  {
    key: "japmala",
    image: "/images/japmala-thaili.webp",
    price: "",
    whatsapp: true,
    hi: {
      type: "जप · ध्यान",
      title: "प्रकृति पथ जप माला थैली",
      sub: "जप · ध्यान · आत्मबोध",
      text: "माला को सुरक्षित रखने के लिए अंदर से मुलायम कपड़े वाली, डोरी से बंद होने वाली सुंदर कढ़ाईदार थैली।",
    },
    en: {
      type: "Japa · Meditation",
      title: "Prakriti Path Japa Mala Pouch",
      sub: "Japa · Meditation · Self-awareness",
      text: "An embroidered drawstring pouch with a soft inner lining to keep your mala safe.",
    },
    buy: [],
  },
  {
    key: "shabdon",
    image: "",
    price: "",
    soon: true,
    hi: { type: "पुस्तक", title: "प्रकृति पथ — शब्दों से आगे", sub: "अमरेश कुमार रुद्र", text: "प्रकृति पथ श्रृंखला की अगली पुस्तक।" },
    en: { type: "Book", title: "Prakriti Path — Beyond Words", sub: "Amresh Kumar Rudra", text: "The next book in the Prakriti Path series." },
    buy: [],
  },
];
