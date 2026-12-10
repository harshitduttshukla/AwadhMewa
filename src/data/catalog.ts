import { Collection, NavCategory, Product } from "@/types/catalog";

export const BRAND_ASSETS = {
  logo: "/images/brand/logo.png",
  logoSmall: "/images/brand/logo-small.png",
  heroBanner: "/images/banners/dry-fruits-hero.webp",
  secondaryBanner: "/images/banners/dry-fruits-hero.webp",
  mobileHeroBanner: "/images/banners/dry-fruits-mobile.webp",
  promoDryFruits: "/images/banners/promo-dryfruits.jpg",
};

export const STORE_INFO = {
  brandName: "AwadhMewa",
  phone: "+91-6388293612",
  phoneAlt: "+91 6388293612",
  whatsappNumber: "916388293612",
  whatsappUrl: "https://wa.me/916388293612?text=Namaste%20AwadhMewa!%20I%20would%20like%20to%20order%20dry%20fruits.",
  demoShipping: { freeThreshold: 1500, fee: 80 },
  stores: [
    {
      name: "Ayodhya Dham, UP",
      address: "Ram Path, Near Hanuman Garhi Crossing, Ayodhya - 224123, Uttar Pradesh, India",
      phones: ["+91-6388293612"],
      mapUrl: "https://maps.google.com/?q=Hanuman+Garhi+Ayodhya+Uttar+Pradesh",
    },
    {
      name: "Chowk, Lucknow",
      address: "Shop No. 18, Gol Darwaza Chowk, Lucknow - 226003, Uttar Pradesh, India",
      phones: ["+91-6388293612"],
      mapUrl: "https://maps.google.com/?q=Gol+Darwaza+Chowk+Lucknow",
    },
  ],
};

export const COLLECTIONS: Omit<Collection, "productCount">[] = [
  {
    "handle": "dry-fruits",
    "title": "All Dry Fruits",
    "subtitle": "Complete Catalogue",
    "description": "Shop the full Awadh Mewa catalogue of nuts, dried fruit, mixes and spices. Compare pack weights and prices and send your selection on WhatsApp.",
    "image": "/images/collections/dry-fruits.jpg"
  },
  {
    "handle": "cashew-nuts-kaju",
    "title": "Cashew Nuts (Kaju)",
    "subtitle": "Whole, Split & Roasted",
    "description": "Buy cashew nuts online from Awadh Mewa. Compare W180 jumbo whole kaju, split fadcha, broken tukda and savoury roasted cashews.",
    "image": "/images/collections/cashew-nuts-kaju.png"
  },
  {
    "handle": "almonds-badam",
    "title": "Almonds (Badam)",
    "subtitle": "Mamra & California Almonds",
    "description": "Buy almonds online from Awadh Mewa. Compare regular, medium and jar-packed Mamra badam, California almonds and sliced badam. Choose 250 g, 500 g or 1 kg packs.",
    "image": "/images/collections/almonds-badam.png"
  },
  {
    "handle": "pista",
    "title": "Pistachios (Pista)",
    "subtitle": "Salted & Pishori",
    "description": "Buy pistachios online from Awadh Mewa. Compare medium and extra-large salted pista, or browse Pishori pistachio kernels.",
    "image": "/images/collections/pista.png"
  },
  {
    "handle": "green-pista",
    "title": "Green Pista Kernels",
    "subtitle": "Whole & Sliced",
    "description": "Compare shelled green pistachios, jumbo green kernels and sliced pista for mithai, baking and desserts.",
    "image": "/images/collections/green-pista.jpg"
  },
  {
    "handle": "raisins-kismis",
    "title": "Raisins (Kishmish)",
    "subtitle": "Golden, Green & Black",
    "description": "Buy kishmish online from Awadh Mewa. Compare Indian and golden raisins, green Afghan kishmish, and black seedless or seeded raisins and munakka.",
    "image": "/images/collections/raisins-kismis.png"
  },
  {
    "handle": "black-grapes",
    "title": "Black Raisins & Munakka",
    "subtitle": "Seedless & Seeded",
    "description": "Browse black seedless kishmish, seeded black kishmish and munakka abjosh.",
    "image": "/images/collections/black-grapes.png"
  },
  {
    "handle": "walnuts-akhrot",
    "title": "Walnuts (Akhrot)",
    "subtitle": "In-Shell, Halves & Pieces",
    "description": "Buy walnuts online from Awadh Mewa. Compare thin-shelled Kagzi akhrot, whole walnut halves and broken walnut kernels.",
    "image": "/images/collections/walnuts-akhrot.png"
  },
  {
    "handle": "dry-figs-anjeer",
    "title": "Dried Figs (Anjeer)",
    "subtitle": "Regular, Premium & Jumbo",
    "description": "Buy anjeer online from Awadh Mewa. Browse regular chewy dried figs, soft premium anjeer and jumbo anjir in three pack sizes.",
    "image": "/images/collections/dry-figs-anjeer.png"
  },
  {
    "handle": "apricot-zardalu",
    "title": "Dried Apricots (Jardalu)",
    "subtitle": "Turkish Apricots & Jardalu",
    "description": "Compare pitted dried Turkish apricots with traditional dried jardalu, also called khubani.",
    "image": "/images/collections/apricot-zardalu.jpg"
  },
  {
    "handle": "dates-khajur",
    "title": "Dates (Khajur)",
    "subtitle": "Soft, Seedless & Dry Dates",
    "description": "Buy dates online from Awadh Mewa. Compare Kimia, Ajwa and Mabroom khajur, pitted seedless dates and whole or seedless dry dates (kharik).",
    "image": "/images/collections/black-dates.png"
  },
  {
    "handle": "black-dates",
    "title": "Black Dates",
    "subtitle": "Kimia, Ajwa & Mabroom",
    "description": "Browse soft, dark dates including Kimia, Ajwa and Mabroom, plus soft seedless dates.",
    "image": "/images/collections/black-dates.png"
  },
  {
    "handle": "red-khajur-dates",
    "title": "Red Dates",
    "subtitle": "Seedless Red Khajur",
    "description": "Find chewy, pitted red dates with a caramel-like flavour.",
    "image": "/images/collections/red-khajur-dates.png"
  },
  {
    "handle": "dry-dates-kharik",
    "title": "Dry Dates (Kharik)",
    "subtitle": "Whole & Seedless",
    "description": "Choose whole yellow kharik or pitted dry date pieces.",
    "image": "/images/collections/dry-dates-kharik.png"
  },
  {
    "handle": "saffron-kesar",
    "title": "Saffron (Kesar)",
    "subtitle": "Mongra Threads",
    "description": "Browse Mongra saffron threads in 1 g, 2 g and 5 g packs.",
    "image": "/images/collections/saffron-kesar.png"
  },
  {
    "handle": "cardamom-elaichi",
    "title": "Cardamom (Elaichi)",
    "subtitle": "Whole Green Pods",
    "description": "Find whole green cardamom pods in the catalogue’s 8 mm size.",
    "image": "/images/collections/cardamom-elaichi.png"
  },
  {
    "handle": "charoli",
    "title": "Charoli (Chironji)",
    "subtitle": "Whole Seeds",
    "description": "Find charoli seeds for shrikhand, kheer and festive sweets.",
    "image": "/images/collections/charoli.png"
  },
  {
    "handle": "dryfruit-mix",
    "title": "Mixed Dry Fruits",
    "subtitle": "Premium, Masala & Roasted",
    "description": "Buy mixed dry fruits online from Awadh Mewa. Compare premium dry fruit mix, Panchratna masala mixed nuts and roasted salted mixed nuts.",
    "image": "/images/collections/dryfruit-mix.png"
  },
  {
    "handle": "dried-fruits",
    "title": "Dried Berries",
    "subtitle": "Cranberries & Blueberries",
    "description": "Buy dried berries online from Awadh Mewa. Compare tangy whole dried cranberries for trail mix or baking with sweeter whole dried blueberries for breakfast or muffins.",
    "image": "/images/collections/dried-fruits.jpg"
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": "prod-001",
    "handle": "cashew-whole-small",
    "title": "Regular Whole Kaju (W320 Cashews)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Best Seller",
    "rating": 4.8,
    "reviewCount": 142,
    "origin": "Goa & Konkan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "W320 whole cashews for everyday snacking, kaju katli or grinding into a paste for gravies.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/cashew-whole-small.png"
    ],
    "variants": [
      {
        "id": "cashew-whole-small-250",
        "label": "250 gms",
        "grams": 250,
        "price": 250,
        "compareAtPrice": 300,
        "inStock": true,
        "sku": "AM-001-250"
      },
      {
        "id": "cashew-whole-small-500",
        "label": "500 gms",
        "grams": 500,
        "price": 490,
        "compareAtPrice": 585,
        "inStock": true,
        "sku": "AM-001-500"
      },
      {
        "id": "cashew-whole-small-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 950,
        "compareAtPrice": 1140,
        "inStock": true,
        "sku": "AM-001-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "whole",
      "everyday"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-002",
    "handle": "cashew-whole-medium",
    "title": "Medium Whole Kaju (W240 Cashews)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Popular",
    "rating": 4.9,
    "reviewCount": 186,
    "origin": "Goa & Konkan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "W240 whole cashews are the medium option in this range. Use the whole kernels in pulao, sweets or a snack bowl.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/cashew-whole-medium.png",
      "/images/collections/cashew-nuts-kaju.png"
    ],
    "variants": [
      {
        "id": "cashew-whole-medium-250",
        "label": "250 gms",
        "grams": 250,
        "price": 275,
        "compareAtPrice": 300,
        "inStock": true,
        "sku": "AM-002-250"
      },
      {
        "id": "cashew-whole-medium-500",
        "label": "500 gms",
        "grams": 500,
        "price": 535,
        "compareAtPrice": 585,
        "inStock": true,
        "sku": "AM-002-500"
      },
      {
        "id": "cashew-whole-medium-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1045,
        "compareAtPrice": 1140,
        "inStock": true,
        "sku": "AM-002-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "whole"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-003",
    "handle": "cashew-whole-large",
    "title": "W180 Jumbo Kaju (Whole Cashews)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Jumbo W180",
    "rating": 4.9,
    "reviewCount": 214,
    "origin": "Mangalore & Goa",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "W180 is the jumbo whole cashew in the Awadh Mewa range. Serve the large kernels whole or use them in festive sweets and gravies.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/cashew-whole-small.png",
      "/images/collections/cashew-nuts-kaju.png"
    ],
    "variants": [
      {
        "id": "cashew-whole-large-250",
        "label": "250 gms",
        "grams": 250,
        "price": 350,
        "compareAtPrice": 375,
        "inStock": true,
        "sku": "AM-003-250"
      },
      {
        "id": "cashew-whole-large-500",
        "label": "500 gms",
        "grams": 500,
        "price": 680,
        "compareAtPrice": 730,
        "inStock": true,
        "sku": "AM-003-500"
      },
      {
        "id": "cashew-whole-large-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1330,
        "compareAtPrice": 1425,
        "inStock": true,
        "sku": "AM-003-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "jumbo",
      "gifting"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-004",
    "handle": "cashew-whole-premium",
    "title": "Premium Whole Kaju",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Export Grade",
    "rating": 4.9,
    "reviewCount": 98,
    "origin": "Mangalore",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole cashew kernels selected for a buttery flavour and firm crunch. Serve them whole for guests or use them in mithai.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/cashew-whole-medium.png",
      "/images/collections/cashew-nuts-kaju.png"
    ],
    "variants": [
      {
        "id": "cashew-whole-premium-250",
        "label": "250 gms",
        "grams": 250,
        "price": 385,
        "compareAtPrice": 420,
        "inStock": true,
        "sku": "AM-004-250"
      },
      {
        "id": "cashew-whole-premium-500",
        "label": "500 gms",
        "grams": 500,
        "price": 750,
        "compareAtPrice": 820,
        "inStock": true,
        "sku": "AM-004-500"
      },
      {
        "id": "cashew-whole-premium-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1465,
        "compareAtPrice": 1595,
        "inStock": true,
        "sku": "AM-004-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "premium"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-005",
    "handle": "cashew-split",
    "title": "Kaju Fadcha (Split Cashew Nuts)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": null,
    "rating": 4.7,
    "reviewCount": 76,
    "origin": "Konkan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Split cashew nuts are flat pieces that are easy to scatter over pulao or fold into halwa. They also work well for grinding into kaju katli.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/cashew-nuts-kaju.png",
      "/images/products/cashew-whole-small.png"
    ],
    "variants": [
      {
        "id": "cashew-split-250",
        "label": "250 gms",
        "grams": 250,
        "price": 240,
        "compareAtPrice": 270,
        "inStock": true,
        "sku": "AM-005-250"
      },
      {
        "id": "cashew-split-500",
        "label": "500 gms",
        "grams": 500,
        "price": 470,
        "compareAtPrice": 525,
        "inStock": true,
        "sku": "AM-005-500"
      },
      {
        "id": "cashew-split-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 910,
        "compareAtPrice": 1025,
        "inStock": true,
        "sku": "AM-005-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "split",
      "cooking"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-006",
    "handle": "cashew-broken",
    "title": "Kaju Tukda (Broken Cashews)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Value Pack",
    "rating": 4.8,
    "reviewCount": 164,
    "origin": "Konkan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Kaju tukda is made up of broken cashew pieces. Use them where the nut is chopped or blended, such as curry bases, batters and mithai.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/cashew-nuts-kaju.png",
      "/images/products/cashew-whole-medium.png"
    ],
    "variants": [
      {
        "id": "cashew-broken-250",
        "label": "250 gms",
        "grams": 250,
        "price": 230,
        "compareAtPrice": 250,
        "inStock": true,
        "sku": "AM-006-250"
      },
      {
        "id": "cashew-broken-500",
        "label": "500 gms",
        "grams": 500,
        "price": 450,
        "compareAtPrice": 490,
        "inStock": true,
        "sku": "AM-006-500"
      },
      {
        "id": "cashew-broken-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 875,
        "compareAtPrice": 950,
        "inStock": true,
        "sku": "AM-006-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "broken",
      "cooking"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-007",
    "handle": "cashew-roasted-salted",
    "title": "Roasted Salted Cashews",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Roasted",
    "rating": 4.9,
    "reviewCount": 195,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole cashews roasted and salted for serving straight from the pack or adding to a savoury snack mix.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/cashew-whole-small.png",
      "/images/collections/cashew-nuts-kaju.png"
    ],
    "variants": [
      {
        "id": "cashew-roasted-salted-250",
        "label": "250 gms",
        "grams": 250,
        "price": 325,
        "compareAtPrice": 350,
        "inStock": true,
        "sku": "AM-007-250"
      },
      {
        "id": "cashew-roasted-salted-500",
        "label": "500 gms",
        "grams": 500,
        "price": 635,
        "compareAtPrice": 680,
        "inStock": true,
        "sku": "AM-007-500"
      },
      {
        "id": "cashew-roasted-salted-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1235,
        "compareAtPrice": 1330,
        "inStock": true,
        "sku": "AM-007-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "roasted",
      "salted",
      "snacks"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-008",
    "handle": "black-pepper-kaju",
    "title": "Black Pepper Kaju",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Flavoured",
    "rating": 4.8,
    "reviewCount": 88,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Roasted whole cashews seasoned with black pepper for a warm, peppery finish.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/cashew-nuts-kaju.png",
      "/images/products/cashew-whole-medium.png"
    ],
    "variants": [
      {
        "id": "black-pepper-kaju-250",
        "label": "250 gms",
        "grams": 250,
        "price": 340,
        "compareAtPrice": 380,
        "inStock": true,
        "sku": "AM-008-250"
      },
      {
        "id": "black-pepper-kaju-500",
        "label": "500 gms",
        "grams": 500,
        "price": 665,
        "compareAtPrice": 740,
        "inStock": true,
        "sku": "AM-008-500"
      },
      {
        "id": "black-pepper-kaju-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1290,
        "compareAtPrice": 1445,
        "inStock": true,
        "sku": "AM-008-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "pepper",
      "roasted",
      "snacks"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-009",
    "handle": "pudina-kaju",
    "title": "Pudina Kaju (Mint Cashews)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Flavoured",
    "rating": 4.7,
    "reviewCount": 64,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Roasted cashews with a mint seasoning. Serve them alongside tea or fold them into a savoury snack mix.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/cashew-nuts-kaju.png",
      "/images/products/cashew-whole-small.png"
    ],
    "variants": [
      {
        "id": "pudina-kaju-250",
        "label": "250 gms",
        "grams": 250,
        "price": 340,
        "compareAtPrice": 375,
        "inStock": true,
        "sku": "AM-009-250"
      },
      {
        "id": "pudina-kaju-500",
        "label": "500 gms",
        "grams": 500,
        "price": 665,
        "compareAtPrice": 730,
        "inStock": true,
        "sku": "AM-009-500"
      },
      {
        "id": "pudina-kaju-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1290,
        "compareAtPrice": 1425,
        "inStock": true,
        "sku": "AM-009-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "pudina",
      "roasted"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-010",
    "handle": "peri-peri-kaju",
    "title": "Peri Peri Kaju (Roasted Cashews)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Spicy Hit",
    "rating": 4.8,
    "reviewCount": 79,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Roasted cashews with a tangy, hot peri peri seasoning for a spicier snack.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/cashew-nuts-kaju.png",
      "/images/products/cashew-whole-medium.png"
    ],
    "variants": [
      {
        "id": "peri-peri-kaju-250",
        "label": "250 gms",
        "grams": 250,
        "price": 345,
        "compareAtPrice": 385,
        "inStock": true,
        "sku": "AM-010-250"
      },
      {
        "id": "peri-peri-kaju-500",
        "label": "500 gms",
        "grams": 500,
        "price": 675,
        "compareAtPrice": 750,
        "inStock": true,
        "sku": "AM-010-500"
      },
      {
        "id": "peri-peri-kaju-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1310,
        "compareAtPrice": 1465,
        "inStock": true,
        "sku": "AM-010-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "peri-peri",
      "roasted"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-011",
    "handle": "cashew-chilta",
    "title": "Chilta Kaju (Skin-On Cashews)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": null,
    "rating": 4.7,
    "reviewCount": 52,
    "origin": "Goa",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Roasted cashews with their thin skins left on for an earthy flavour. Serve them as an alternative to peeled whole kaju.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/cashew-nuts-kaju.png",
      "/images/products/cashew-whole-small.png"
    ],
    "variants": [
      {
        "id": "cashew-chilta-250",
        "label": "250 gms",
        "grams": 250,
        "price": 310,
        "compareAtPrice": 340,
        "inStock": true,
        "sku": "AM-011-250"
      },
      {
        "id": "cashew-chilta-500",
        "label": "500 gms",
        "grams": 500,
        "price": 605,
        "compareAtPrice": 665,
        "inStock": true,
        "sku": "AM-011-500"
      },
      {
        "id": "cashew-chilta-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1180,
        "compareAtPrice": 1290,
        "inStock": true,
        "sku": "AM-011-1KG"
      }
    ],
    "tags": [
      "cashew",
      "kaju",
      "roasted",
      "traditional"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-012",
    "handle": "badam-regular",
    "title": "Regular California Almonds (Badam)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "Best Seller",
    "rating": 4.8,
    "reviewCount": 265,
    "origin": "California",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole California almonds for everyday snacking, soaking or blending into badam milk.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/badam-regular.png",
      "/images/collections/almonds-badam.png"
    ],
    "variants": [
      {
        "id": "badam-regular-250",
        "label": "250 gms",
        "grams": 250,
        "price": 250,
        "compareAtPrice": 450,
        "inStock": true,
        "sku": "AM-012-250"
      },
      {
        "id": "badam-regular-500",
        "label": "500 gms",
        "grams": 500,
        "price": 490,
        "compareAtPrice": 880,
        "inStock": true,
        "sku": "AM-012-500"
      },
      {
        "id": "badam-regular-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 950,
        "compareAtPrice": 1710,
        "inStock": true,
        "sku": "AM-012-1KG"
      }
    ],
    "tags": [
      "almonds",
      "badam",
      "everyday"
    ],
    "isBestSeller": true,
    "isFeatured": true
  },
  {
    "id": "prod-013",
    "handle": "badam-mini-spl",
    "title": "Mini Special Almonds (Badam)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 118,
    "origin": "California",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Small whole almonds with a sweet, crunchy bite. Stir them into cereal or use them in baking without chopping larger kernels.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/almonds-badam.png",
      "/images/products/badam-regular.png"
    ],
    "variants": [
      {
        "id": "badam-mini-spl-250",
        "label": "250 gms",
        "grams": 250,
        "price": 325,
        "compareAtPrice": 360,
        "inStock": true,
        "sku": "AM-013-250"
      },
      {
        "id": "badam-mini-spl-500",
        "label": "500 gms",
        "grams": 500,
        "price": 635,
        "compareAtPrice": 700,
        "inStock": true,
        "sku": "AM-013-500"
      },
      {
        "id": "badam-mini-spl-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1235,
        "compareAtPrice": 1370,
        "inStock": true,
        "sku": "AM-013-1KG"
      }
    ],
    "tags": [
      "almonds",
      "badam",
      "mini"
    ],
    "isBestSeller": false,
    "isFeatured": true
  },
  {
    "id": "prod-014",
    "handle": "badam-special",
    "title": "Special Nonpareil Almonds (Badam)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "Jumbo Grade",
    "rating": 4.9,
    "reviewCount": 174,
    "origin": "California Nonpareil",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Large, thin-skinned Nonpareil almonds. Use the whole kernels on dessert platters or chop them for a textured garnish.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/badam-regular.png",
      "/images/collections/almonds-badam.png"
    ],
    "variants": [
      {
        "id": "badam-special-250",
        "label": "250 gms",
        "grams": 250,
        "price": 400,
        "compareAtPrice": 440,
        "inStock": true,
        "sku": "AM-014-250"
      },
      {
        "id": "badam-special-500",
        "label": "500 gms",
        "grams": 500,
        "price": 780,
        "compareAtPrice": 860,
        "inStock": true,
        "sku": "AM-014-500"
      },
      {
        "id": "badam-special-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1520,
        "compareAtPrice": 1670,
        "inStock": true,
        "sku": "AM-014-1KG"
      }
    ],
    "tags": [
      "almonds",
      "badam",
      "special",
      "gifting"
    ],
    "isBestSeller": false,
    "isFeatured": true
  },
  {
    "id": "prod-015",
    "handle": "badam-salted",
    "title": "Roasted Salted Almonds (Badam)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "Roasted",
    "rating": 4.8,
    "reviewCount": 131,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole almonds oven-roasted and tossed with rock salt for a ready-to-serve savoury snack.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/almonds-badam.png",
      "/images/products/badam-regular.png"
    ],
    "variants": [
      {
        "id": "badam-salted-250",
        "label": "250 gms",
        "grams": 250,
        "price": 350,
        "compareAtPrice": 385,
        "inStock": true,
        "sku": "AM-015-250"
      },
      {
        "id": "badam-salted-500",
        "label": "500 gms",
        "grams": 500,
        "price": 680,
        "compareAtPrice": 750,
        "inStock": true,
        "sku": "AM-015-500"
      },
      {
        "id": "badam-salted-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1330,
        "compareAtPrice": 1465,
        "inStock": true,
        "sku": "AM-015-1KG"
      }
    ],
    "tags": [
      "almonds",
      "badam",
      "salted",
      "roasted"
    ],
    "isBestSeller": false,
    "isFeatured": true
  },
  {
    "id": "prod-016",
    "handle": "mamro-medium",
    "title": "Medium Mamra Badam",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "High Oil",
    "rating": 4.9,
    "reviewCount": 147,
    "origin": "Iran / Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Medium Mamra almonds with concave kernels. Compare them with the regular unpolished Mamra or the jumbo jar.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/badam-regular.png",
      "/images/collections/almonds-badam.png"
    ],
    "variants": [
      {
        "id": "mamro-medium-250",
        "label": "250 gms",
        "grams": 250,
        "price": 680,
        "compareAtPrice": 750,
        "inStock": true,
        "sku": "AM-016-250"
      },
      {
        "id": "mamro-medium-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1325,
        "compareAtPrice": 1460,
        "inStock": true,
        "sku": "AM-016-500"
      },
      {
        "id": "mamro-medium-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2585,
        "compareAtPrice": 2850,
        "inStock": true,
        "sku": "AM-016-1KG"
      }
    ],
    "tags": [
      "almonds",
      "badam",
      "mamra",
      "premium"
    ],
    "isBestSeller": false,
    "isFeatured": true
  },
  {
    "id": "prod-017",
    "handle": "mamro-small",
    "title": "Regular Mamra Badam (Unpolished Almonds)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "Authentic",
    "rating": 4.8,
    "reviewCount": 84,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Regular Mamra badam is the unpolished option in the Awadh Mewa range. Serve the whole almonds as a snack or soak them before eating.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/almonds-badam.png",
      "/images/products/badam-regular.png"
    ],
    "variants": [
      {
        "id": "mamro-small-250",
        "label": "250 gms",
        "grams": 250,
        "price": 590,
        "compareAtPrice": 650,
        "inStock": true,
        "sku": "AM-017-250"
      },
      {
        "id": "mamro-small-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1150,
        "compareAtPrice": 1270,
        "inStock": true,
        "sku": "AM-017-500"
      },
      {
        "id": "mamro-small-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2240,
        "compareAtPrice": 2470,
        "inStock": true,
        "sku": "AM-017-1KG"
      }
    ],
    "tags": [
      "almonds",
      "badam",
      "mamra"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-018",
    "handle": "mamra-badam-big-copy",
    "title": "Premium Mamra Badam Jar",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "Gift Jar",
    "rating": 5.0,
    "reviewCount": 93,
    "origin": "Iran / Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Jumbo Mamra almonds in a reusable jar. Choose this listing for the jar format and compare pack weights before ordering.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/badam-regular.png",
      "/images/collections/almonds-badam.png"
    ],
    "variants": [
      {
        "id": "mamra-badam-big-copy-250",
        "label": "250 gms",
        "grams": 250,
        "price": 740,
        "compareAtPrice": 820,
        "inStock": true,
        "sku": "AM-018-250"
      },
      {
        "id": "mamra-badam-big-copy-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1445,
        "compareAtPrice": 1600,
        "inStock": true,
        "sku": "AM-018-500"
      },
      {
        "id": "mamra-badam-big-copy-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2810,
        "compareAtPrice": 3115,
        "inStock": true,
        "sku": "AM-018-1KG"
      }
    ],
    "tags": [
      "almonds",
      "badam",
      "mamra",
      "jar",
      "gifting"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-019",
    "handle": "almonds-sliced",
    "title": "Sliced Almonds (Badam Flakes)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 67,
    "origin": "California",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Thin flakes of blanched almonds for scattering over kheer, pressing into mithai or folding into cake batter.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/almonds-badam.png",
      "/images/products/badam-regular.png"
    ],
    "variants": [
      {
        "id": "almonds-sliced-250",
        "label": "250 gms",
        "grams": 250,
        "price": 310,
        "compareAtPrice": 345,
        "inStock": true,
        "sku": "AM-019-250"
      },
      {
        "id": "almonds-sliced-500",
        "label": "500 gms",
        "grams": 500,
        "price": 605,
        "compareAtPrice": 675,
        "inStock": true,
        "sku": "AM-019-500"
      },
      {
        "id": "almonds-sliced-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1180,
        "compareAtPrice": 1310,
        "inStock": true,
        "sku": "AM-019-1KG"
      }
    ],
    "tags": [
      "almonds",
      "badam",
      "sliced",
      "baking"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-020",
    "handle": "salted-pista-medium",
    "title": "Medium Roasted Salted Pista",
    "category": "Pista",
    "categoryHandle": "pista",
    "badge": "Best Seller",
    "rating": 4.9,
    "reviewCount": 162,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Medium in-shell pistachios, roasted and lightly salted. The shells are naturally open for serving as a snack.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/pista.png"
    ],
    "variants": [
      {
        "id": "salted-pista-medium-250",
        "label": "250 gms",
        "grams": 250,
        "price": 490,
        "compareAtPrice": 540,
        "inStock": true,
        "sku": "AM-020-250"
      },
      {
        "id": "salted-pista-medium-500",
        "label": "500 gms",
        "grams": 500,
        "price": 955,
        "compareAtPrice": 1055,
        "inStock": true,
        "sku": "AM-020-500"
      },
      {
        "id": "salted-pista-medium-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1860,
        "compareAtPrice": 2050,
        "inStock": true,
        "sku": "AM-020-1KG"
      }
    ],
    "tags": [
      "pista",
      "pistachio",
      "salted",
      "roasted"
    ],
    "isBestSeller": true,
    "isFeatured": false
  },
  {
    "id": "prod-021",
    "handle": "salted-pista-premium",
    "title": "Premium Extra-Large Salted Pista",
    "category": "Pista",
    "categoryHandle": "pista",
    "badge": "Jumbo",
    "rating": 4.9,
    "reviewCount": 129,
    "origin": "Iranian Akbari",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Extra-large salted pistachios with green kernels. Choose these for larger nuts or the medium roasted salted pista for a smaller size.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/pista.png"
    ],
    "variants": [
      {
        "id": "salted-pista-premium-250",
        "label": "250 gms",
        "grams": 250,
        "price": 560,
        "compareAtPrice": 620,
        "inStock": true,
        "sku": "AM-021-250"
      },
      {
        "id": "salted-pista-premium-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1090,
        "compareAtPrice": 1210,
        "inStock": true,
        "sku": "AM-021-500"
      },
      {
        "id": "salted-pista-premium-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2130,
        "compareAtPrice": 2355,
        "inStock": true,
        "sku": "AM-021-1KG"
      }
    ],
    "tags": [
      "pista",
      "pistachio",
      "salted",
      "premium"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-022",
    "handle": "green-pista",
    "title": "Unsalted Green Pista Kernels",
    "category": "Green Pista",
    "categoryHandle": "green-pista",
    "badge": "No Shell",
    "rating": 4.9,
    "reviewCount": 108,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Shelled, unsalted green pistachio kernels for barfi and kulfi. Use them whole, chop them or grind them for a dessert topping.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/green-pista.jpg"
    ],
    "variants": [
      {
        "id": "green-pista-250",
        "label": "250 gms",
        "grams": 250,
        "price": 620,
        "compareAtPrice": 680,
        "inStock": true,
        "sku": "AM-022-250"
      },
      {
        "id": "green-pista-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1210,
        "compareAtPrice": 1325,
        "inStock": true,
        "sku": "AM-022-500"
      },
      {
        "id": "green-pista-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2355,
        "compareAtPrice": 2585,
        "inStock": true,
        "sku": "AM-022-1KG"
      }
    ],
    "tags": [
      "pista",
      "green-pista",
      "kernels"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-023",
    "handle": "green-pista-big",
    "title": "Jumbo Green Pista Kernels",
    "category": "Green Pista",
    "categoryHandle": "green-pista",
    "badge": "Super Green",
    "rating": 4.9,
    "reviewCount": 86,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Large shelled green pistachio kernels for serving whole or chopping into a coarse garnish for sweets.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/green-pista.jpg"
    ],
    "variants": [
      {
        "id": "green-pista-big-250",
        "label": "250 gms",
        "grams": 250,
        "price": 690,
        "compareAtPrice": 750,
        "inStock": true,
        "sku": "AM-023-250"
      },
      {
        "id": "green-pista-big-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1345,
        "compareAtPrice": 1460,
        "inStock": true,
        "sku": "AM-023-500"
      },
      {
        "id": "green-pista-big-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2620,
        "compareAtPrice": 2850,
        "inStock": true,
        "sku": "AM-023-1KG"
      }
    ],
    "tags": [
      "pista",
      "green-pista",
      "premium"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-024",
    "handle": "pishori-pista",
    "title": "Pishori Pista (Pistachio Kernels)",
    "category": "Pista",
    "categoryHandle": "pista",
    "badge": "Royal Grade",
    "rating": 5.0,
    "reviewCount": 115,
    "origin": "Peshawar / Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Pishori pistachio kernels have a sweet, aromatic flavour suitable for mithai and dessert garnishes.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/pista.png",
      "/images/collections/green-pista.jpg"
    ],
    "variants": [
      {
        "id": "pishori-pista-250",
        "label": "250 gms",
        "grams": 250,
        "price": 720,
        "compareAtPrice": 790,
        "inStock": true,
        "sku": "AM-024-250"
      },
      {
        "id": "pishori-pista-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1405,
        "compareAtPrice": 1540,
        "inStock": true,
        "sku": "AM-024-500"
      },
      {
        "id": "pishori-pista-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2735,
        "compareAtPrice": 3000,
        "inStock": true,
        "sku": "AM-024-1KG"
      }
    ],
    "tags": [
      "pista",
      "pishori",
      "premium"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-025",
    "handle": "pistachio-pista-slice",
    "title": "Sliced Pistachios (Pista Flakes)",
    "category": "Green Pista",
    "categoryHandle": "green-pista",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 54,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Green pistachio kernels cut into even slivers for garnishing mithai, kulfi and ice cream.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/green-pista.jpg"
    ],
    "variants": [
      {
        "id": "pistachio-pista-slice-250",
        "label": "250 gms",
        "grams": 250,
        "price": 660,
        "compareAtPrice": 720,
        "inStock": true,
        "sku": "AM-025-250"
      },
      {
        "id": "pistachio-pista-slice-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1285,
        "compareAtPrice": 1405,
        "inStock": true,
        "sku": "AM-025-500"
      },
      {
        "id": "pistachio-pista-slice-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2510,
        "compareAtPrice": 2735,
        "inStock": true,
        "sku": "AM-025-1KG"
      }
    ],
    "tags": [
      "pista",
      "slice",
      "garnish"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-026",
    "handle": "raisins-indian",
    "title": "Indian Kishmish (Golden-Green Raisins)",
    "category": "Raisins (Kismis)",
    "categoryHandle": "raisins-kismis",
    "badge": "Best Seller",
    "rating": 4.8,
    "reviewCount": 210,
    "origin": "Sangli, Maharashtra",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Golden-green Indian raisins for everyday cooking, baking or stirring into breakfast.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/raisins-indian.png",
      "/images/products/raisins-indian-2.png"
    ],
    "variants": [
      {
        "id": "raisins-indian-250",
        "label": "250 gms",
        "grams": 250,
        "price": 115,
        "compareAtPrice": 140,
        "inStock": true,
        "sku": "AM-026-250"
      },
      {
        "id": "raisins-indian-500",
        "label": "500 gms",
        "grams": 500,
        "price": 225,
        "compareAtPrice": 275,
        "inStock": true,
        "sku": "AM-026-500"
      },
      {
        "id": "raisins-indian-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 435,
        "compareAtPrice": 530,
        "inStock": true,
        "sku": "AM-026-1KG"
      }
    ],
    "tags": [
      "raisins",
      "kismis",
      "kishmish",
      "sweet"
    ],
    "isBestSeller": true,
    "isFeatured": false
  },
  {
    "id": "prod-027",
    "handle": "raisins-indian-premium",
    "title": "Premium Golden Kishmish",
    "category": "Raisins (Kismis)",
    "categoryHandle": "raisins-kismis",
    "badge": "Jumbo Golden",
    "rating": 4.9,
    "reviewCount": 114,
    "origin": "Sangli, Maharashtra",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Plump, extra-long golden raisins for eating as a snack or adding whole to rice dishes and sweets.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/raisins-indian-2.png",
      "/images/collections/raisins-kismis.png"
    ],
    "variants": [
      {
        "id": "raisins-indian-premium-250",
        "label": "250 gms",
        "grams": 250,
        "price": 145,
        "compareAtPrice": 175,
        "inStock": true,
        "sku": "AM-027-250"
      },
      {
        "id": "raisins-indian-premium-500",
        "label": "500 gms",
        "grams": 500,
        "price": 285,
        "compareAtPrice": 340,
        "inStock": true,
        "sku": "AM-027-500"
      },
      {
        "id": "raisins-indian-premium-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 550,
        "compareAtPrice": 665,
        "inStock": true,
        "sku": "AM-027-1KG"
      }
    ],
    "tags": [
      "raisins",
      "kismis",
      "premium"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-028",
    "handle": "raisins-afghan",
    "title": "Afghan Kishmish (Green Raisins)",
    "category": "Raisins (Kismis)",
    "categoryHandle": "raisins-kismis",
    "badge": "Imported",
    "rating": 4.8,
    "reviewCount": 138,
    "origin": "Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Soft green Afghan raisins with a honey-like sweetness for biryani, desserts or snacking.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/raisins-kismis.png",
      "/images/products/raisins-indian-2.png"
    ],
    "variants": [
      {
        "id": "raisins-afghan-250",
        "label": "250 gms",
        "grams": 250,
        "price": 200,
        "compareAtPrice": 225,
        "inStock": true,
        "sku": "AM-028-250"
      },
      {
        "id": "raisins-afghan-500",
        "label": "500 gms",
        "grams": 500,
        "price": 390,
        "compareAtPrice": 440,
        "inStock": true,
        "sku": "AM-028-500"
      },
      {
        "id": "raisins-afghan-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 760,
        "compareAtPrice": 855,
        "inStock": true,
        "sku": "AM-028-1KG"
      }
    ],
    "tags": [
      "raisins",
      "kismis",
      "afghan"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-029",
    "handle": "black-grapes-seedless-jumbo",
    "title": "Jumbo Black Seedless Kishmish",
    "category": "Black Grapes",
    "categoryHandle": "black-grapes",
    "badge": "Seedless",
    "rating": 4.9,
    "reviewCount": 97,
    "origin": "Nashik / Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Large black raisins without seeds. Stir them into baking or serve them whole in a snack mix.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/black-grapes.png"
    ],
    "variants": [
      {
        "id": "black-grapes-seedless-jumbo-250",
        "label": "250 gms",
        "grams": 250,
        "price": 190,
        "compareAtPrice": 220,
        "inStock": true,
        "sku": "AM-029-250"
      },
      {
        "id": "black-grapes-seedless-jumbo-500",
        "label": "500 gms",
        "grams": 500,
        "price": 370,
        "compareAtPrice": 430,
        "inStock": true,
        "sku": "AM-029-500"
      },
      {
        "id": "black-grapes-seedless-jumbo-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 720,
        "compareAtPrice": 835,
        "inStock": true,
        "sku": "AM-029-1KG"
      }
    ],
    "tags": [
      "black-grapes",
      "raisins",
      "seedless"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-030",
    "handle": "black-grapes-with-seed",
    "title": "Seeded Black Kishmish",
    "category": "Black Grapes",
    "categoryHandle": "black-grapes",
    "badge": "Traditional",
    "rating": 4.8,
    "reviewCount": 72,
    "origin": "Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Black raisins with their seeds intact. Choose this listing if you prefer the seeded variety.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/black-grapes.png"
    ],
    "variants": [
      {
        "id": "black-grapes-with-seed-250",
        "label": "250 gms",
        "grams": 250,
        "price": 170,
        "compareAtPrice": 195,
        "inStock": true,
        "sku": "AM-030-250"
      },
      {
        "id": "black-grapes-with-seed-500",
        "label": "500 gms",
        "grams": 500,
        "price": 330,
        "compareAtPrice": 380,
        "inStock": true,
        "sku": "AM-030-500"
      },
      {
        "id": "black-grapes-with-seed-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 645,
        "compareAtPrice": 740,
        "inStock": true,
        "sku": "AM-030-1KG"
      }
    ],
    "tags": [
      "black-grapes",
      "raisins",
      "with-seed"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-031",
    "handle": "munnaka-abjosh",
    "title": "Munakka Abjosh",
    "category": "Black Grapes",
    "categoryHandle": "black-grapes",
    "badge": "Immunity",
    "rating": 4.9,
    "reviewCount": 151,
    "origin": "Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Large, fleshy dried grapes sold as munakka abjosh. Serve them as they are or soak them before using in recipes.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/black-grapes.png"
    ],
    "variants": [
      {
        "id": "munnaka-abjosh-250",
        "label": "250 gms",
        "grams": 250,
        "price": 240,
        "compareAtPrice": 280,
        "inStock": true,
        "sku": "AM-031-250"
      },
      {
        "id": "munnaka-abjosh-500",
        "label": "500 gms",
        "grams": 500,
        "price": 470,
        "compareAtPrice": 545,
        "inStock": true,
        "sku": "AM-031-500"
      },
      {
        "id": "munnaka-abjosh-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 910,
        "compareAtPrice": 1065,
        "inStock": true,
        "sku": "AM-031-1KG"
      }
    ],
    "tags": [
      "munnaka",
      "abjosh",
      "black-grapes"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-032",
    "handle": "walnut-half-white",
    "title": "Premium Light Walnut Halves",
    "category": "Walnuts (Akhrot)",
    "categoryHandle": "walnuts-akhrot",
    "badge": "Snow White",
    "rating": 4.9,
    "reviewCount": 189,
    "origin": "Kashmir / Chile",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Extra-light shelled walnut halves. Their intact shape works well for topping cakes, mithai and salads.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/walnut-half-white.png",
      "/images/collections/walnuts-akhrot.png"
    ],
    "variants": [
      {
        "id": "walnut-half-white-250",
        "label": "250 gms",
        "grams": 250,
        "price": 450,
        "compareAtPrice": 510,
        "inStock": true,
        "sku": "AM-032-250"
      },
      {
        "id": "walnut-half-white-500",
        "label": "500 gms",
        "grams": 500,
        "price": 880,
        "compareAtPrice": 995,
        "inStock": true,
        "sku": "AM-032-500"
      },
      {
        "id": "walnut-half-white-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1710,
        "compareAtPrice": 1940,
        "inStock": true,
        "sku": "AM-032-1KG"
      }
    ],
    "tags": [
      "walnuts",
      "akhrot",
      "kernels",
      "omega3"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-033",
    "handle": "walnut-half",
    "title": "Shelled Walnut Halves (Akhrot)",
    "category": "Walnuts (Akhrot)",
    "categoryHandle": "walnuts-akhrot",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 112,
    "origin": "Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole shelled walnut halves with an earthy flavour. Chop them for baking or eat them whole.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/walnut-half.png",
      "/images/collections/walnuts-akhrot.png"
    ],
    "variants": [
      {
        "id": "walnut-half-250",
        "label": "250 gms",
        "grams": 250,
        "price": 390,
        "compareAtPrice": 440,
        "inStock": true,
        "sku": "AM-033-250"
      },
      {
        "id": "walnut-half-500",
        "label": "500 gms",
        "grams": 500,
        "price": 760,
        "compareAtPrice": 860,
        "inStock": true,
        "sku": "AM-033-500"
      },
      {
        "id": "walnut-half-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1480,
        "compareAtPrice": 1670,
        "inStock": true,
        "sku": "AM-033-1KG"
      }
    ],
    "tags": [
      "walnuts",
      "akhrot",
      "half"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-034",
    "handle": "walnut-broken",
    "title": "Akhrot Tukda (Broken Walnuts)",
    "category": "Walnuts (Akhrot)",
    "categoryHandle": "walnuts-akhrot",
    "badge": "Value Pack",
    "rating": 4.7,
    "reviewCount": 94,
    "origin": "Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Broken shelled walnut kernels for baking or blending. The pieces are ready to stir into brownies, smoothies and porridge.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/walnuts-akhrot.png",
      "/images/products/walnut-half.png"
    ],
    "variants": [
      {
        "id": "walnut-broken-250",
        "label": "250 gms",
        "grams": 250,
        "price": 320,
        "compareAtPrice": 360,
        "inStock": true,
        "sku": "AM-034-250"
      },
      {
        "id": "walnut-broken-500",
        "label": "500 gms",
        "grams": 500,
        "price": 625,
        "compareAtPrice": 700,
        "inStock": true,
        "sku": "AM-034-500"
      },
      {
        "id": "walnut-broken-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1215,
        "compareAtPrice": 1370,
        "inStock": true,
        "sku": "AM-034-1KG"
      }
    ],
    "tags": [
      "walnuts",
      "akhrot",
      "broken"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-035",
    "handle": "walnuts-whole-1",
    "title": "Kagzi Akhrot (In-Shell Walnuts)",
    "category": "Walnuts (Akhrot)",
    "categoryHandle": "walnuts-akhrot",
    "badge": "Paper Shell",
    "rating": 4.8,
    "reviewCount": 78,
    "origin": "Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole Kagzi walnuts in their thin paper shells. Crack them just before serving if you prefer to shell your own akhrot.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/walnuts-akhrot.png",
      "/images/products/walnut-half-white.png"
    ],
    "variants": [
      {
        "id": "walnuts-whole-1-250",
        "label": "250 gms",
        "grams": 250,
        "price": 260,
        "compareAtPrice": 295,
        "inStock": true,
        "sku": "AM-035-250"
      },
      {
        "id": "walnuts-whole-1-500",
        "label": "500 gms",
        "grams": 500,
        "price": 505,
        "compareAtPrice": 575,
        "inStock": true,
        "sku": "AM-035-500"
      },
      {
        "id": "walnuts-whole-1-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 990,
        "compareAtPrice": 1120,
        "inStock": true,
        "sku": "AM-035-1KG"
      }
    ],
    "tags": [
      "walnuts",
      "akhrot",
      "whole"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-036",
    "handle": "fig-regular",
    "title": "Regular Dried Figs (Anjeer)",
    "category": "Dry Figs (Anjeer)",
    "categoryHandle": "dry-figs-anjeer",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 121,
    "origin": "Afghanistan / Turkey",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Chewy whole dried figs for snacking, chopping into porridge or soaking before serving.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dry-figs-anjeer.png"
    ],
    "variants": [
      {
        "id": "fig-regular-250",
        "label": "250 gms",
        "grams": 250,
        "price": 360,
        "compareAtPrice": 410,
        "inStock": true,
        "sku": "AM-036-250"
      },
      {
        "id": "fig-regular-500",
        "label": "500 gms",
        "grams": 500,
        "price": 700,
        "compareAtPrice": 800,
        "inStock": true,
        "sku": "AM-036-500"
      },
      {
        "id": "fig-regular-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1370,
        "compareAtPrice": 1560,
        "inStock": true,
        "sku": "AM-036-1KG"
      }
    ],
    "tags": [
      "anjeer",
      "figs",
      "fibre"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-037",
    "handle": "fig-premium",
    "title": "Premium Dried Anjeer",
    "category": "Dry Figs (Anjeer)",
    "categoryHandle": "dry-figs-anjeer",
    "badge": "Popular",
    "rating": 4.9,
    "reviewCount": 166,
    "origin": "Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Large golden-brown dried figs with soft centres. Serve them whole or slice them into desserts.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dry-figs-anjeer.png"
    ],
    "variants": [
      {
        "id": "fig-premium-250",
        "label": "250 gms",
        "grams": 250,
        "price": 450,
        "compareAtPrice": 500,
        "inStock": true,
        "sku": "AM-037-250"
      },
      {
        "id": "fig-premium-500",
        "label": "500 gms",
        "grams": 500,
        "price": 880,
        "compareAtPrice": 975,
        "inStock": true,
        "sku": "AM-037-500"
      },
      {
        "id": "fig-premium-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1710,
        "compareAtPrice": 1900,
        "inStock": true,
        "sku": "AM-037-1KG"
      }
    ],
    "tags": [
      "anjeer",
      "figs",
      "premium"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-038",
    "handle": "fig-anjir-premium-copy",
    "title": "Jumbo Dried Anjeer (Figs)",
    "category": "Dry Figs (Anjeer)",
    "categoryHandle": "dry-figs-anjeer",
    "badge": "Jumbo Crown",
    "rating": 5.0,
    "reviewCount": 89,
    "origin": "Turkey",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Jumbo figs with a soft texture and honeyed flavour. Slice the larger fruit for dessert or serve it whole.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dry-figs-anjeer.png"
    ],
    "variants": [
      {
        "id": "fig-anjir-premium-copy-250",
        "label": "250 gms",
        "grams": 250,
        "price": 520,
        "compareAtPrice": 580,
        "inStock": true,
        "sku": "AM-038-250"
      },
      {
        "id": "fig-anjir-premium-copy-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1015,
        "compareAtPrice": 1130,
        "inStock": true,
        "sku": "AM-038-500"
      },
      {
        "id": "fig-anjir-premium-copy-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1975,
        "compareAtPrice": 2205,
        "inStock": true,
        "sku": "AM-038-1KG"
      }
    ],
    "tags": [
      "anjeer",
      "figs",
      "jumbo"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-039",
    "handle": "turkish-apricot",
    "title": "Dried Turkish Apricots (Pitted)",
    "category": "Apricot (Zardalu)",
    "categoryHandle": "apricot-zardalu",
    "badge": "Imported",
    "rating": 4.8,
    "reviewCount": 104,
    "origin": "Turkey",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole pitted Turkish apricots with a soft, plump texture. Eat them as a snack or slice them into baking.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/apricot-zardalu.jpg"
    ],
    "variants": [
      {
        "id": "turkish-apricot-250",
        "label": "250 gms",
        "grams": 250,
        "price": 260,
        "compareAtPrice": 300,
        "inStock": true,
        "sku": "AM-039-250"
      },
      {
        "id": "turkish-apricot-500",
        "label": "500 gms",
        "grams": 500,
        "price": 505,
        "compareAtPrice": 585,
        "inStock": true,
        "sku": "AM-039-500"
      },
      {
        "id": "turkish-apricot-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 990,
        "compareAtPrice": 1140,
        "inStock": true,
        "sku": "AM-039-1KG"
      }
    ],
    "tags": [
      "apricot",
      "zardalu",
      "turkish"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-040",
    "handle": "apricots-premium",
    "title": "Premium Dried Jardalu (Khubani)",
    "category": "Apricot (Zardalu)",
    "categoryHandle": "apricot-zardalu",
    "badge": "Tangy Sweet",
    "rating": 4.8,
    "reviewCount": 83,
    "origin": "Ladakh / Hunza",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Traditional dried apricots for Parsi dishes, festive recipes or snacking. Simmer the fruit when a recipe calls for softened jardalu.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/apricot-zardalu.jpg"
    ],
    "variants": [
      {
        "id": "apricots-premium-250",
        "label": "250 gms",
        "grams": 250,
        "price": 240,
        "compareAtPrice": 275,
        "inStock": true,
        "sku": "AM-040-250"
      },
      {
        "id": "apricots-premium-500",
        "label": "500 gms",
        "grams": 500,
        "price": 470,
        "compareAtPrice": 535,
        "inStock": true,
        "sku": "AM-040-500"
      },
      {
        "id": "apricots-premium-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 910,
        "compareAtPrice": 1045,
        "inStock": true,
        "sku": "AM-040-1KG"
      }
    ],
    "tags": [
      "apricot",
      "zardalu",
      "jardalu"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-041",
    "handle": "black-dates",
    "title": "Kimia Dates (Black Khajur)",
    "category": "Black Dates",
    "categoryHandle": "black-dates",
    "badge": "Best Seller",
    "rating": 4.8,
    "reviewCount": 198,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Soft, dark Kimia dates with a tender texture. Use them in desserts or serve them as soft whole fruit.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/black-dates.png"
    ],
    "variants": [
      {
        "id": "black-dates-250",
        "label": "250 gms",
        "grams": 250,
        "price": 160,
        "compareAtPrice": 190,
        "inStock": true,
        "sku": "AM-041-250"
      },
      {
        "id": "black-dates-500",
        "label": "500 gms",
        "grams": 500,
        "price": 310,
        "compareAtPrice": 370,
        "inStock": true,
        "sku": "AM-041-500"
      },
      {
        "id": "black-dates-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 610,
        "compareAtPrice": 720,
        "inStock": true,
        "sku": "AM-041-1KG"
      }
    ],
    "tags": [
      "dates",
      "khajur",
      "black-dates",
      "kimia"
    ],
    "isBestSeller": true,
    "isFeatured": false
  },
  {
    "id": "prod-042",
    "handle": "dates-seedless",
    "title": "Soft Seedless Dates",
    "category": "Black Dates",
    "categoryHandle": "black-dates",
    "badge": "Seedless",
    "rating": 4.7,
    "reviewCount": 134,
    "origin": "Oman",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Soft pitted dates ready to blend into smoothies, mash for energy balls or chop for baking.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/black-dates.png"
    ],
    "variants": [
      {
        "id": "dates-seedless-250",
        "label": "250 gms",
        "grams": 250,
        "price": 150,
        "compareAtPrice": 180,
        "inStock": true,
        "sku": "AM-042-250"
      },
      {
        "id": "dates-seedless-500",
        "label": "500 gms",
        "grams": 500,
        "price": 290,
        "compareAtPrice": 350,
        "inStock": true,
        "sku": "AM-042-500"
      },
      {
        "id": "dates-seedless-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 570,
        "compareAtPrice": 685,
        "inStock": true,
        "sku": "AM-042-1KG"
      }
    ],
    "tags": [
      "dates",
      "khajur",
      "seedless"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-043",
    "handle": "red-dates-seedless",
    "title": "Red Seedless Dates",
    "category": "Red Khajur (Dates)",
    "categoryHandle": "red-khajur-dates",
    "badge": "Seedless",
    "rating": 4.8,
    "reviewCount": 69,
    "origin": "Saudi / UAE",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Chewy pitted red dates with a caramel-like flavour. Slice them into breakfast or serve as a snack.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/red-khajur-dates.png"
    ],
    "variants": [
      {
        "id": "red-dates-seedless-250",
        "label": "250 gms",
        "grams": 250,
        "price": 165,
        "compareAtPrice": 195,
        "inStock": true,
        "sku": "AM-043-250"
      },
      {
        "id": "red-dates-seedless-500",
        "label": "500 gms",
        "grams": 500,
        "price": 320,
        "compareAtPrice": 380,
        "inStock": true,
        "sku": "AM-043-500"
      },
      {
        "id": "red-dates-seedless-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 625,
        "compareAtPrice": 740,
        "inStock": true,
        "sku": "AM-043-1KG"
      }
    ],
    "tags": [
      "dates",
      "red-khajur",
      "seedless"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-044",
    "handle": "ajwa-dates",
    "title": "Ajwa Dates (Khajur)",
    "category": "Black Dates",
    "categoryHandle": "black-dates",
    "badge": "Authentic",
    "rating": 5.0,
    "reviewCount": 145,
    "origin": "Medina",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Dark, soft Ajwa dates with a prune-like flavour. Choose this listing when you want the Ajwa variety.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/black-dates.png"
    ],
    "variants": [
      {
        "id": "ajwa-dates-250",
        "label": "250 gms",
        "grams": 250,
        "price": 480,
        "compareAtPrice": 550,
        "inStock": true,
        "sku": "AM-044-250"
      },
      {
        "id": "ajwa-dates-500",
        "label": "500 gms",
        "grams": 500,
        "price": 935,
        "compareAtPrice": 1070,
        "inStock": true,
        "sku": "AM-044-500"
      },
      {
        "id": "ajwa-dates-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1825,
        "compareAtPrice": 2090,
        "inStock": true,
        "sku": "AM-044-1KG"
      }
    ],
    "tags": [
      "dates",
      "ajwa",
      "premium"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-045",
    "handle": "mabroom-dates",
    "title": "Mabroom Dates (Khajur)",
    "category": "Black Dates",
    "categoryHandle": "black-dates",
    "badge": "Long Soft",
    "rating": 4.9,
    "reviewCount": 87,
    "origin": "Saudi Arabia",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Long, slender Mabroom dates with a chewy texture and mild sweetness for serving whole.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/red-khajur-dates.png"
    ],
    "variants": [
      {
        "id": "mabroom-dates-250",
        "label": "250 gms",
        "grams": 250,
        "price": 390,
        "compareAtPrice": 440,
        "inStock": true,
        "sku": "AM-045-250"
      },
      {
        "id": "mabroom-dates-500",
        "label": "500 gms",
        "grams": 500,
        "price": 760,
        "compareAtPrice": 860,
        "inStock": true,
        "sku": "AM-045-500"
      },
      {
        "id": "mabroom-dates-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1480,
        "compareAtPrice": 1670,
        "inStock": true,
        "sku": "AM-045-1KG"
      }
    ],
    "tags": [
      "dates",
      "mabroom",
      "premium"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-046",
    "handle": "kharik",
    "title": "Whole Yellow Kharik (Dry Dates)",
    "category": "Dry Dates (Kharik)",
    "categoryHandle": "dry-dates-kharik",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 109,
    "origin": "Rajasthan / Gujarat",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole yellow dry dates with a firm texture. Use them in recipes that call for kharik or simmer them in milk.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dry-dates-kharik.png"
    ],
    "variants": [
      {
        "id": "kharik-250",
        "label": "250 gms",
        "grams": 250,
        "price": 140,
        "compareAtPrice": 165,
        "inStock": true,
        "sku": "AM-046-250"
      },
      {
        "id": "kharik-500",
        "label": "500 gms",
        "grams": 500,
        "price": 275,
        "compareAtPrice": 320,
        "inStock": true,
        "sku": "AM-046-500"
      },
      {
        "id": "kharik-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 530,
        "compareAtPrice": 625,
        "inStock": true,
        "sku": "AM-046-1KG"
      }
    ],
    "tags": [
      "kharik",
      "dry-dates"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-047",
    "handle": "kharik-pieces-seedless",
    "title": "Seedless Kharik Pieces",
    "category": "Dry Dates (Kharik)",
    "categoryHandle": "dry-dates-kharik",
    "badge": "Ready to Blend",
    "rating": 4.7,
    "reviewCount": 61,
    "origin": "India",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Pitted dry date pieces ready to simmer in milk or grind into powder.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dry-dates-kharik.png"
    ],
    "variants": [
      {
        "id": "kharik-pieces-seedless-250",
        "label": "250 gms",
        "grams": 250,
        "price": 155,
        "compareAtPrice": 180,
        "inStock": true,
        "sku": "AM-047-250"
      },
      {
        "id": "kharik-pieces-seedless-500",
        "label": "500 gms",
        "grams": 500,
        "price": 300,
        "compareAtPrice": 350,
        "inStock": true,
        "sku": "AM-047-500"
      },
      {
        "id": "kharik-pieces-seedless-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 590,
        "compareAtPrice": 685,
        "inStock": true,
        "sku": "AM-047-1KG"
      }
    ],
    "tags": [
      "kharik",
      "dry-dates",
      "seedless"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-048",
    "handle": "saffron-kesar-kashmiri",
    "title": "Kashmiri Mongra Kesar (Saffron Threads)",
    "category": "Saffron (Kesar)",
    "categoryHandle": "saffron-kesar",
    "badge": "Pure A++",
    "rating": 5.0,
    "reviewCount": 176,
    "origin": "Pampore, Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Saffron threads listed as Kashmiri Mongra, with Pampore recorded as the source in the catalogue. Steep a few threads in warm milk or water before adding to a dish.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/saffron-kesar.png"
    ],
    "variants": [
      {
        "id": "saffron-kesar-kashmiri-1g",
        "label": "1 gm",
        "grams": 1,
        "price": 495,
        "compareAtPrice": 560,
        "inStock": true,
        "sku": "AM-048-1G"
      },
      {
        "id": "saffron-kesar-kashmiri-2g",
        "label": "2 gms",
        "grams": 2,
        "price": 950,
        "compareAtPrice": 1075,
        "inStock": true,
        "sku": "AM-048-2G"
      },
      {
        "id": "saffron-kesar-kashmiri-5g",
        "label": "5 gms",
        "grams": 5,
        "price": 2302,
        "compareAtPrice": 2604,
        "inStock": true,
        "sku": "AM-048-5G"
      }
    ],
    "tags": [
      "saffron",
      "kesar",
      "kashmiri"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-049",
    "handle": "cardamom-elaichi",
    "title": "8 mm Green Cardamom (Elaichi)",
    "category": "Cardamom (Elaichi)",
    "categoryHandle": "cardamom-elaichi",
    "badge": "Bold 8mm",
    "rating": 4.9,
    "reviewCount": 119,
    "origin": "Idukki, Kerala",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole green cardamom pods listed in the 8 mm size. Gently crush the pods to flavour chai, rice or sweets.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/cardamom-elaichi.png",
      "/images/collections/cardamom-elaichi.png"
    ],
    "variants": [
      {
        "id": "cardamom-elaichi-250",
        "label": "250 gms",
        "grams": 250,
        "price": 650,
        "compareAtPrice": 720,
        "inStock": true,
        "sku": "AM-049-250"
      },
      {
        "id": "cardamom-elaichi-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1270,
        "compareAtPrice": 1405,
        "inStock": true,
        "sku": "AM-049-500"
      },
      {
        "id": "cardamom-elaichi-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2470,
        "compareAtPrice": 2735,
        "inStock": true,
        "sku": "AM-049-1KG"
      }
    ],
    "tags": [
      "cardamom",
      "elaichi",
      "spices"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-050",
    "handle": "charoli",
    "title": "Charoli (Chironji Seeds)",
    "category": "Charoli",
    "categoryHandle": "charoli",
    "badge": "Traditional",
    "rating": 4.8,
    "reviewCount": 74,
    "origin": "Madhya Pradesh",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Small, nutty chironji seeds used to garnish shrikhand, kheer and festive sweets.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/charoli.png",
      "/images/collections/charoli.png"
    ],
    "variants": [
      {
        "id": "charoli-250",
        "label": "250 gms",
        "grams": 250,
        "price": 580,
        "compareAtPrice": 640,
        "inStock": true,
        "sku": "AM-050-250"
      },
      {
        "id": "charoli-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1130,
        "compareAtPrice": 1250,
        "inStock": true,
        "sku": "AM-050-500"
      },
      {
        "id": "charoli-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2205,
        "compareAtPrice": 2430,
        "inStock": true,
        "sku": "AM-050-1KG"
      }
    ],
    "tags": [
      "charoli",
      "chironji",
      "mithai"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-051",
    "handle": "hazelnuts",
    "title": "Whole Roasted Hazelnuts",
    "category": "Dry Fruits",
    "categoryHandle": "dry-fruits",
    "badge": "Gourmet",
    "rating": 4.8,
    "reviewCount": 66,
    "origin": "Turkey",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole roasted hazelnuts for pralines, chocolate spreads or chopping over desserts.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dry-fruits.jpg"
    ],
    "variants": [
      {
        "id": "hazelnuts-250",
        "label": "250 gms",
        "grams": 250,
        "price": 460,
        "compareAtPrice": 510,
        "inStock": true,
        "sku": "AM-051-250"
      },
      {
        "id": "hazelnuts-500",
        "label": "500 gms",
        "grams": 500,
        "price": 895,
        "compareAtPrice": 995,
        "inStock": true,
        "sku": "AM-051-500"
      },
      {
        "id": "hazelnuts-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1750,
        "compareAtPrice": 1940,
        "inStock": true,
        "sku": "AM-051-1KG"
      }
    ],
    "tags": [
      "hazelnuts",
      "exotic-nuts"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-052",
    "handle": "pecan-nuts",
    "title": "Pecan Halves",
    "category": "Dry Fruits",
    "categoryHandle": "dry-fruits",
    "badge": "Gourmet",
    "rating": 4.9,
    "reviewCount": 58,
    "origin": "USA",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Buttery pecan halves for topping pies, baking into cookies or scattering over oatmeal.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dry-fruits.jpg"
    ],
    "variants": [
      {
        "id": "pecan-nuts-250",
        "label": "250 gms",
        "grams": 250,
        "price": 540,
        "compareAtPrice": 600,
        "inStock": true,
        "sku": "AM-052-250"
      },
      {
        "id": "pecan-nuts-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1055,
        "compareAtPrice": 1170,
        "inStock": true,
        "sku": "AM-052-500"
      },
      {
        "id": "pecan-nuts-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2050,
        "compareAtPrice": 2280,
        "inStock": true,
        "sku": "AM-052-1KG"
      }
    ],
    "tags": [
      "pecan",
      "exotic-nuts"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-053",
    "handle": "macadamia-nuts",
    "title": "Whole Macadamia Nuts",
    "category": "Dry Fruits",
    "categoryHandle": "dry-fruits",
    "badge": "Exotic",
    "rating": 4.9,
    "reviewCount": 51,
    "origin": "Australia",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Creamy macadamia kernels for serving whole, chopping for cookies or folding into a nut mix.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dry-fruits.jpg"
    ],
    "variants": [
      {
        "id": "macadamia-nuts-250",
        "label": "250 gms",
        "grams": 250,
        "price": 690,
        "compareAtPrice": 760,
        "inStock": true,
        "sku": "AM-053-250"
      },
      {
        "id": "macadamia-nuts-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1345,
        "compareAtPrice": 1480,
        "inStock": true,
        "sku": "AM-053-500"
      },
      {
        "id": "macadamia-nuts-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 2620,
        "compareAtPrice": 2890,
        "inStock": true,
        "sku": "AM-053-1KG"
      }
    ],
    "tags": [
      "macadamia",
      "exotic-nuts"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-054",
    "handle": "chilgoza-pine-nuts",
    "title": "Roasted Chilgoza (Pine Nuts)",
    "category": "Dry Fruits",
    "categoryHandle": "dry-fruits",
    "badge": "Rare Harvest",
    "rating": 4.9,
    "reviewCount": 92,
    "origin": "Kinnaur / Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Roasted pine nuts with a delicate, resinous flavour. Scatter the small kernels over rice, salads or desserts.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dry-fruits.jpg"
    ],
    "variants": [
      {
        "id": "chilgoza-pine-nuts-250",
        "label": "250 gms",
        "grams": 250,
        "price": 950,
        "compareAtPrice": 1080,
        "inStock": true,
        "sku": "AM-054-250"
      },
      {
        "id": "chilgoza-pine-nuts-500",
        "label": "500 gms",
        "grams": 500,
        "price": 1850,
        "compareAtPrice": 2105,
        "inStock": true,
        "sku": "AM-054-500"
      },
      {
        "id": "chilgoza-pine-nuts-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 3610,
        "compareAtPrice": 4105,
        "inStock": true,
        "sku": "AM-054-1KG"
      }
    ],
    "tags": [
      "chilgoza",
      "pine-nuts",
      "exotic-nuts"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-055",
    "handle": "dry-fruits-mix-premium",
    "title": "Premium Dry Fruit Mix",
    "category": "DryFruit Mix",
    "categoryHandle": "dryfruit-mix",
    "badge": "Best Seller",
    "rating": 4.9,
    "reviewCount": 154,
    "origin": "AwadhMewa Signature Blend",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "The catalogue lists almonds, cashews, green raisins, pistachios and black raisins for this blend. Ask for the current label if purchasing for a dietary requirement.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/products/dry-fruits-mix-premium.jpg"
    ],
    "variants": [
      {
        "id": "dry-fruits-mix-premium-250",
        "label": "250 gms",
        "grams": 250,
        "price": 340,
        "compareAtPrice": 390,
        "inStock": true,
        "sku": "AM-055-250"
      },
      {
        "id": "dry-fruits-mix-premium-500",
        "label": "500 gms",
        "grams": 500,
        "price": 665,
        "compareAtPrice": 760,
        "inStock": true,
        "sku": "AM-055-500"
      },
      {
        "id": "dry-fruits-mix-premium-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1290,
        "compareAtPrice": 1480,
        "inStock": true,
        "sku": "AM-055-1KG"
      }
    ],
    "tags": [
      "mix",
      "dryfruit-mix",
      "trail-mix"
    ],
    "isBestSeller": true,
    "isFeatured": false
  },
  {
    "id": "prod-056",
    "handle": "panchratna-mix-dryfruits",
    "title": "Panchratna Masala Mixed Nuts",
    "category": "DryFruit Mix",
    "categoryHandle": "dryfruit-mix",
    "badge": "5-Nut Mix",
    "rating": 4.8,
    "reviewCount": 127,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "A five-nut mix seasoned with masala for a savoury snack. Ask for the current ingredient and allergen list before ordering.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dryfruit-mix.png",
      "/images/products/dry-fruits-mix-premium.jpg"
    ],
    "variants": [
      {
        "id": "panchratna-mix-dryfruits-250",
        "label": "250 gms",
        "grams": 250,
        "price": 360,
        "compareAtPrice": 410,
        "inStock": true,
        "sku": "AM-056-250"
      },
      {
        "id": "panchratna-mix-dryfruits-500",
        "label": "500 gms",
        "grams": 500,
        "price": 700,
        "compareAtPrice": 800,
        "inStock": true,
        "sku": "AM-056-500"
      },
      {
        "id": "panchratna-mix-dryfruits-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1370,
        "compareAtPrice": 1560,
        "inStock": true,
        "sku": "AM-056-1KG"
      }
    ],
    "tags": [
      "mix",
      "masala",
      "panchratna",
      "roasted"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-057",
    "handle": "premium-roasted-salted-mix-nuts",
    "title": "Roasted Salted Mixed Nuts",
    "category": "DryFruit Mix",
    "categoryHandle": "dryfruit-mix",
    "badge": "Roasted",
    "rating": 4.9,
    "reviewCount": 111,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "A dry-roasted, lightly salted mix. The catalogue lists almonds, cashews, pistachios and walnuts.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dry-fruits.jpg",
      "/images/products/dry-fruits-mix-premium.jpg"
    ],
    "variants": [
      {
        "id": "premium-roasted-salted-mix-nuts-250",
        "label": "250 gms",
        "grams": 250,
        "price": 395,
        "compareAtPrice": 445,
        "inStock": true,
        "sku": "AM-057-250"
      },
      {
        "id": "premium-roasted-salted-mix-nuts-500",
        "label": "500 gms",
        "grams": 500,
        "price": 770,
        "compareAtPrice": 870,
        "inStock": true,
        "sku": "AM-057-500"
      },
      {
        "id": "premium-roasted-salted-mix-nuts-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1500,
        "compareAtPrice": 1690,
        "inStock": true,
        "sku": "AM-057-1KG"
      }
    ],
    "tags": [
      "mix",
      "roasted",
      "salted"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-058",
    "handle": "dried-cranberries",
    "title": "Whole Dried Cranberries",
    "category": "Dried Fruits",
    "categoryHandle": "dried-fruits",
    "badge": "Berry Boost",
    "rating": 4.8,
    "reviewCount": 88,
    "origin": "USA",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Tangy dried cranberries for adding tartness to trail mix, sprinkling over salads or baking into biscuits.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dried-fruits.jpg"
    ],
    "variants": [
      {
        "id": "dried-cranberries-250",
        "label": "250 gms",
        "grams": 250,
        "price": 245,
        "compareAtPrice": 285,
        "inStock": true,
        "sku": "AM-058-250"
      },
      {
        "id": "dried-cranberries-500",
        "label": "500 gms",
        "grams": 500,
        "price": 480,
        "compareAtPrice": 555,
        "inStock": true,
        "sku": "AM-058-500"
      },
      {
        "id": "dried-cranberries-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 930,
        "compareAtPrice": 1085,
        "inStock": true,
        "sku": "AM-058-1KG"
      }
    ],
    "tags": [
      "cranberries",
      "dried-fruits",
      "berries"
    ],
    "isBestSeller": false,
    "isFeatured": false
  },
  {
    "id": "prod-059",
    "handle": "dried-blueberry",
    "title": "Whole Dried Blueberries",
    "category": "Dried Fruits",
    "categoryHandle": "dried-fruits",
    "badge": "Antioxidant",
    "rating": 4.9,
    "reviewCount": 73,
    "origin": "USA",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Whole dried blueberries for a sweeter fruit addition to porridge, muffins and trail mix.",
    "highlights": [
      "100% Natural & Hygienically Packed",
      "Hand-Sorted Shuddh AwadhMewa Grade",
      "Resealable Food-Grade Freshness Pouch"
    ],
    "images": [
      "/images/collections/dried-fruits.jpg"
    ],
    "variants": [
      {
        "id": "dried-blueberry-250",
        "label": "250 gms",
        "grams": 250,
        "price": 440,
        "compareAtPrice": 495,
        "inStock": true,
        "sku": "AM-059-250"
      },
      {
        "id": "dried-blueberry-500",
        "label": "500 gms",
        "grams": 500,
        "price": 860,
        "compareAtPrice": 965,
        "inStock": true,
        "sku": "AM-059-500"
      },
      {
        "id": "dried-blueberry-1000",
        "label": "1 kg",
        "grams": 1000,
        "price": 1670,
        "compareAtPrice": 1880,
        "inStock": true,
        "sku": "AM-059-1KG"
      }
    ],
    "tags": [
      "blueberry",
      "dried-fruits",
      "berries"
    ],
    "isBestSeller": false,
    "isFeatured": false
  }
];

export const NAV_CATEGORIES: NavCategory[] = [
  {
    label: "Dry Fruits",
    handle: "dry-fruits",
    megaLinks: [
      { label: "View all Dry Fruits", handle: "dry-fruits" },
      { label: "Almonds (Badam)", handle: "almonds-badam" },
      { label: "Cashew Nuts (Kaju)", handle: "cashew-nuts-kaju" },
      { label: "Raisins (Kismis)", handle: "raisins-kismis" },
      { label: "Pista", handle: "pista" },
      { label: "Green Pista", handle: "green-pista" },
      { label: "Dry Figs (Anjeer)", handle: "dry-figs-anjeer" },
      { label: "Apricot (Zardalu)", handle: "apricot-zardalu" },
      { label: "Walnuts (Akhrot)", handle: "walnuts-akhrot" },
      { label: "Dates (Khajur)", handle: "dates-khajur" },
      { label: "Black Dates", handle: "black-dates" },
      { label: "Red Khajur (Dates)", handle: "red-khajur-dates" },
      { label: "Dry Dates (Kharik)", handle: "dry-dates-kharik" },
      { label: "Saffron (Kesar)", handle: "saffron-kesar" },
      { label: "Cardamom (Elaichi)", handle: "cardamom-elaichi" },
      { label: "Black Grapes & Munnaka", handle: "black-grapes" },
      { label: "Charoli", handle: "charoli" },
      { label: "DryFruit Mix", handle: "dryfruit-mix" },
      { label: "Dried Berries", handle: "dried-fruits" },
    ],
    promo: {
      kicker: "Hand-picked Selection",
      title: "Premium Dry Fruits",
      text: "Compare whole, split and roasted nuts, dried fruit and mixes.",
      image: "/images/banners/promo-dryfruits.jpg",
      href: "/collections/dry-fruits",
    },
  },
  { label: "Almonds", handle: "almonds-badam" },
  { label: "Cashews", handle: "cashew-nuts-kaju" },
  { label: "Pista", handle: "pista" },
  { label: "Raisins", handle: "raisins-kismis" },
  { label: "Walnuts", handle: "walnuts-akhrot" },
  { label: "Dried Figs (Anjeer)", handle: "dry-figs-anjeer" },
  { label: "Dates (Khajur)", handle: "dates-khajur" },
  { label: "Saffron", handle: "saffron-kesar" },
  { label: "Mixed Dry Fruits", handle: "dryfruit-mix" },
  { label: "Dried Berries", handle: "dried-fruits" },
];
