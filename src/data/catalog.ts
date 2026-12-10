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
  tagline: "Sacred Purity of Awadh — Shuddh Dry Fruits, Panchmeva & Festive Gifting",
  phone: "+91-6388293612",
  phoneAlt: "+91 6388293612",
  whatsappNumber: "916388293612",
  whatsappUrl: "https://wa.me/916388293612?text=Namaste%20AwadhMewa!%20I%20would%20like%20to%20order%20dry%20fruits.",
  freeShippingThreshold: 1500,
  shippingBanner: "Free Delivery over INR 1,500 across Ayodhya, Lucknow, UP & Bihar",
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

export const COLLECTIONS: Collection[] = [
  {
    "handle": "dry-fruits",
    "title": "All Dry Fruits",
    "subtitle": "Complete Range",
    "description": "Hand-picked almonds, cashews, pistachios, walnuts, raisins, figs & dates.",
    "image": "/images/collections/dry-fruits.jpg",
    "productCount": 59
  },
  {
    "handle": "cashew-nuts-kaju",
    "title": "Cashew Nuts (Kaju)",
    "subtitle": "W180 to Roasted",
    "description": "Whole, split, tukda & flavour-roasted Konkan and Goan cashews.",
    "image": "/images/collections/cashew-nuts-kaju.png",
    "productCount": 11
  },
  {
    "handle": "almonds-badam",
    "title": "Almonds (Badam)",
    "subtitle": "California & Mamra",
    "description": "Daily soaking California almonds & high-oil Kashmiri/Iranian Mamra.",
    "image": "/images/collections/almonds-badam.png",
    "productCount": 8
  },
  {
    "handle": "pista",
    "title": "Pista (Salted & Pishori)",
    "subtitle": "Iranian Harvest",
    "description": "Naturally opened roasted salted pistachios & aromatic Pishori kernels.",
    "image": "/images/collections/pista.png",
    "productCount": 3
  },
  {
    "handle": "green-pista",
    "title": "Green Pista",
    "subtitle": "Unshelled Kernels",
    "description": "Emerald green shelled pistachio kernels & dessert slivers.",
    "image": "/images/collections/green-pista.jpg",
    "productCount": 3
  },
  {
    "handle": "raisins-kismis",
    "title": "Raisins (Kismis)",
    "subtitle": "Indian & Afghan",
    "description": "Sun-dried golden Sangli kishmish and honey-sweet Afghan raisins.",
    "image": "/images/collections/raisins-kismis.png",
    "productCount": 3
  },
  {
    "handle": "black-grapes",
    "title": "Black Grapes & Munnaka",
    "subtitle": "Seedless & Abjosh",
    "description": "Iron-rich jumbo black raisins and traditional Afghan Munnaka.",
    "image": "/images/collections/black-grapes.png",
    "productCount": 3
  },
  {
    "handle": "walnuts-akhrot",
    "title": "Walnuts (Akhrot)",
    "subtitle": "Kashmiri & Chilean",
    "description": "Snow-white whole halves, broken kernels & paper-shell Kagzi walnuts.",
    "image": "/images/collections/walnuts-akhrot.png",
    "productCount": 4
  },
  {
    "handle": "dry-figs-anjeer",
    "title": "Dry Figs (Anjeer)",
    "subtitle": "Afghani & Turkish",
    "description": "Fibre-rich sun-dried Anjeer in regular, premium & jumbo crowns.",
    "image": "/images/collections/dry-figs-anjeer.png",
    "productCount": 3
  },
  {
    "handle": "apricot-zardalu",
    "title": "Apricot (Zardalu)",
    "subtitle": "Turkish & Ladakh",
    "description": "Soft pitted Turkish apricots and tangy traditional Jardalu.",
    "image": "/images/collections/apricot-zardalu.jpg",
    "productCount": 2
  },
  {
    "handle": "black-dates",
    "title": "Black Dates (Khajur)",
    "subtitle": "Kimia, Ajwa & Mabroom",
    "description": "Soft melt-in-mouth Kimia, Medina Ajwa, Mabroom & seedless dates.",
    "image": "/images/collections/black-dates.png",
    "productCount": 4
  },
  {
    "handle": "red-khajur-dates",
    "title": "Red Khajur (Dates)",
    "subtitle": "Naturally Sweet",
    "description": "Chewy caramel-rich pitted red dates.",
    "image": "/images/collections/red-khajur-dates.png",
    "productCount": 1
  },
  {
    "handle": "dry-dates-kharik",
    "title": "Dry Dates (Kharik)",
    "subtitle": "Whole & Seedless",
    "description": "Traditional sun-dried yellow Kharik for winter milk & vitality.",
    "image": "/images/collections/dry-dates-kharik.png",
    "productCount": 2
  },
  {
    "handle": "saffron-kesar",
    "title": "Saffron (Kesar)",
    "subtitle": "Kashmiri Mongra",
    "description": "Pure A++ Pampore Kashmiri saffron threads.",
    "image": "/images/collections/saffron-kesar.png",
    "productCount": 1
  },
  {
    "handle": "cardamom-elaichi",
    "title": "Cardamom (Elaichi)",
    "subtitle": "Bold 8mm Green",
    "description": "Fragrant Idukki green cardamom pods.",
    "image": "/images/collections/cardamom-elaichi.png",
    "productCount": 1
  },
  {
    "handle": "charoli",
    "title": "Charoli (Chironji)",
    "subtitle": "Mithai Essential",
    "description": "Crunchy nutty seeds for shrikhand, kheer & dry fruit mixes.",
    "image": "/images/collections/charoli.png",
    "productCount": 1
  },
  {
    "handle": "dryfruit-mix",
    "title": "DryFruit Mix",
    "subtitle": "Signature Blends",
    "description": "Panchratna masala mix, roasted salted mix & daily vitality trail blends.",
    "image": "/images/collections/dryfruit-mix.png",
    "productCount": 3
  },
  {
    "handle": "dried-fruits",
    "title": "Dried Berries & Fruits",
    "subtitle": "Cranberry & Blueberry",
    "description": "Antioxidant-rich dried cranberries and whole blueberries.",
    "image": "/images/collections/dried-fruits.jpg",
    "productCount": 2
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": "prod-001",
    "handle": "cashew-whole-small",
    "title": "Kaju (Cashew) Regular",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Best Seller",
    "rating": 4.8,
    "reviewCount": 142,
    "origin": "Goa & Konkan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Crisp, naturally sweet whole W320-grade cashews hygienically packed for everyday snacking, sweets, and rich Indian gravies.",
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
    "title": "Kaju (Cashew) Medium",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Popular",
    "rating": 4.9,
    "reviewCount": 186,
    "origin": "Goa & Konkan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Hand-sorted W240 medium whole cashews with a creamy crunch and uniform ivory finish.",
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
    "title": "Kaju (Cashew) Large",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Jumbo W180",
    "rating": 4.9,
    "reviewCount": 214,
    "origin": "Mangalore & Goa",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Jumbo W180 whole cashews prized for festive gifting, rich gravies, and royal hospitality.",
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
    "title": "Kaju (Cashew) Premium",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Export Grade",
    "rating": 4.9,
    "reviewCount": 98,
    "origin": "Mangalore",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Top-tier export-grade whole cashew kernels selected for maximum crunch and buttery aroma.",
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
    "title": "Kaju Fadcha (Split Cashew)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": null,
    "rating": 4.7,
    "reviewCount": 76,
    "origin": "Konkan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Clean two-piece split cashews ideal for kaju katli, pulao, halwa, and everyday cooking.",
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
    "title": "Kaju Tukda (Cashew Broken)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Value Pack",
    "rating": 4.8,
    "reviewCount": 164,
    "origin": "Konkan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Fresh broken cashew pieces offering the same rich nutrition for smoothies, curries, and mithai.",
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
    "title": "Kaju (Cashew) Roasted Salted",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Roasted",
    "rating": 4.9,
    "reviewCount": 195,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Slow-roasted whole cashews lightly dusted with fine sea salt for guilt-free evening munching.",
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
    "description": "Crunchy roasted cashews coated with freshly cracked Malabar black pepper.",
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
    "title": "Pudina Kaju",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Flavoured",
    "rating": 4.7,
    "reviewCount": 64,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Zesty mint-spiced roasted cashews with a refreshing herbal punch.",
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
    "title": "Peri Peri Kaju",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": "Spicy Hit",
    "rating": 4.8,
    "reviewCount": 79,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Fiery, tangy peri-peri seasoned roasted cashews crafted for bold snack lovers.",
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
    "title": "Chilta Kaju (Skin-On Cashew)",
    "category": "Cashew Nuts (Kaju)",
    "categoryHandle": "cashew-nuts-kaju",
    "badge": null,
    "rating": 4.7,
    "reviewCount": 52,
    "origin": "Goa",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Traditional skin-on roasted cashews retaining natural antioxidants and earthy flavour.",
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
    "title": "Badam (Regular)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "Best Seller",
    "rating": 4.8,
    "reviewCount": 265,
    "origin": "California",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Nutritious California almonds rich in Vitamin E, protein, and dietary fibre for daily soaking.",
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
    "title": "Badam (Mini Special)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 118,
    "origin": "California",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Sweet, crunchy bite-sized special grade almonds packed fresh in airtight pouches.",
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
    "title": "Badam (Special)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "Jumbo Grade",
    "rating": 4.9,
    "reviewCount": 174,
    "origin": "California Nonpareil",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Large Nonpareil select almonds with thin skins and rich sweet nutty flavour.",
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
    "title": "Badam (Salted)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "Roasted",
    "rating": 4.8,
    "reviewCount": 131,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Oven-roasted crunchy almonds lightly tossed in rock salt for clean snacking.",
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
    "title": "Mamra Badam Medium",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "High Oil",
    "rating": 4.9,
    "reviewCount": 147,
    "origin": "Iran / Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Authentic concave-shaped Mamra almonds renowned for high natural almond oil and brain nutrition.",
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
    "title": "Mamra Badam Regular",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": "Authentic",
    "rating": 4.8,
    "reviewCount": 84,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Pure unpolished Mamra almonds ideal for morning soaked nutrition and kids.",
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
    "description": "Handpicked jumbo Mamra almonds sealed in a reusable airtight jar.",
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
    "title": "Almonds Sliced (Badam Flakes)",
    "category": "Almonds (Badam)",
    "categoryHandle": "almonds-badam",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 67,
    "origin": "California",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Paper-thin blanched almond flakes ready for kheer, mithai garnish, and baking.",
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
    "title": "Salted Pista (Medium)",
    "category": "Pista",
    "categoryHandle": "pista",
    "badge": "Best Seller",
    "rating": 4.9,
    "reviewCount": 162,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Naturally opened roasted pistachios lightly salted inside crisp shells.",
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
    "title": "Salted Pista (Premium)",
    "category": "Pista",
    "categoryHandle": "pista",
    "badge": "Jumbo",
    "rating": 4.9,
    "reviewCount": 129,
    "origin": "Iranian Akbari",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Extra-large Iranian pistachios with vibrant green kernels and balanced saltiness.",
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
    "title": "Green Pista (Unsalted Kernels)",
    "category": "Green Pista",
    "categoryHandle": "green-pista",
    "badge": "No Shell",
    "rating": 4.9,
    "reviewCount": 108,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Vibrant emerald green shelled pistachio kernels ideal for barfi, kulfi, and desserts.",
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
    "title": "Green Pista (Big)",
    "category": "Green Pista",
    "categoryHandle": "green-pista",
    "badge": "Super Green",
    "rating": 4.9,
    "reviewCount": 86,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Jumbo green pistachio kernels selected for rich colour and buttery crunch.",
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
    "title": "Pishori Pista",
    "category": "Pista",
    "categoryHandle": "pista",
    "badge": "Royal Grade",
    "rating": 5.0,
    "reviewCount": 115,
    "origin": "Peshawar / Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Aromatic sweet Pishori pistachio kernels prized by traditional confectioners.",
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
    "title": "Pista Slice (Pistachio Flakes)",
    "category": "Green Pista",
    "categoryHandle": "green-pista",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 54,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Uniformly sliced green pistachio slivers for festive mithai and ice cream toppings.",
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
    "title": "Kishmish (Raisins Indian)",
    "category": "Raisins (Kismis)",
    "categoryHandle": "raisins-kismis",
    "badge": "Best Seller",
    "rating": 4.8,
    "reviewCount": 210,
    "origin": "Sangli, Maharashtra",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Golden-green sun-dried Indian raisins packed with natural sweetness and iron.",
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
    "title": "Kishmish (Raisins) Premium",
    "category": "Raisins (Kismis)",
    "categoryHandle": "raisins-kismis",
    "badge": "Jumbo Golden",
    "rating": 4.9,
    "reviewCount": 114,
    "origin": "Sangli, Maharashtra",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Plump, juicy extra-long golden raisins with zero added sugar or sulphur.",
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
    "title": "Afghan Kishmish",
    "category": "Raisins (Kismis)",
    "categoryHandle": "raisins-kismis",
    "badge": "Imported",
    "rating": 4.8,
    "reviewCount": 138,
    "origin": "Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Soft, honey-sweet green Afghan raisins prized for snacking and rich biryanis.",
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
    "title": "Black Kishmish Seedless Jumbo",
    "category": "Black Grapes",
    "categoryHandle": "black-grapes",
    "badge": "Seedless",
    "rating": 4.9,
    "reviewCount": 97,
    "origin": "Nashik / Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Naturally sweet seedless jumbo black raisins rich in antioxidants and iron.",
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
    "title": "Black Kishmish with Seed",
    "category": "Black Grapes",
    "categoryHandle": "black-grapes",
    "badge": "Traditional",
    "rating": 4.8,
    "reviewCount": 72,
    "origin": "Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Traditional seeded black raisins known in Ayurveda for haemoglobin & digestion.",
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
    "title": "Munnaka (Abjosh)",
    "category": "Black Grapes",
    "categoryHandle": "black-grapes",
    "badge": "Immunity",
    "rating": 4.9,
    "reviewCount": 151,
    "origin": "Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Large, meaty Afghan Munnaka soaked overnight for natural wellness and warmth.",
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
    "title": "Akhrot (Walnut Half Premium)",
    "category": "Walnuts (Akhrot)",
    "categoryHandle": "walnuts-akhrot",
    "badge": "Snow White",
    "rating": 4.9,
    "reviewCount": 189,
    "origin": "Kashmir / Chile",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Extra-light snow-white whole walnut halves bursting with Omega-3 fatty acids.",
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
    "title": "Akhrot (Walnut Half)",
    "category": "Walnuts (Akhrot)",
    "categoryHandle": "walnuts-akhrot",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 112,
    "origin": "Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Freshly shelled crisp Kashmiri walnut halves with rich earthy taste.",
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
    "title": "Akhrot Tukda (Walnut Broken)",
    "category": "Walnuts (Akhrot)",
    "categoryHandle": "walnuts-akhrot",
    "badge": "Value Pack",
    "rating": 4.7,
    "reviewCount": 94,
    "origin": "Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Clean broken walnut kernels perfect for brownies, smoothies, and daily brain food.",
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
    "title": "Walnut Whole (In-Shell Kagzi)",
    "category": "Walnuts (Akhrot)",
    "categoryHandle": "walnuts-akhrot",
    "badge": "Paper Shell",
    "rating": 4.8,
    "reviewCount": 78,
    "origin": "Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Thin-shelled Kashmiri Kagzi whole walnuts easy to crack by hand.",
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
    "title": "Fig (Anjeer) Regular",
    "category": "Dry Figs (Anjeer)",
    "categoryHandle": "dry-figs-anjeer",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 121,
    "origin": "Afghanistan / Turkey",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Naturally dried chewy figs rich in calcium, potassium, and digestive fibre.",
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
    "title": "Fig (Anjir) Premium",
    "category": "Dry Figs (Anjeer)",
    "categoryHandle": "dry-figs-anjeer",
    "badge": "Popular",
    "rating": 4.9,
    "reviewCount": 166,
    "origin": "Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Large soft-centre golden-brown Afghani Anjeer packed without preservatives.",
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
    "title": "Jumbo Anjir (Fig)",
    "category": "Dry Figs (Anjeer)",
    "categoryHandle": "dry-figs-anjeer",
    "badge": "Jumbo Crown",
    "rating": 5.0,
    "reviewCount": 89,
    "origin": "Turkey",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Soft, honeyed jumbo figs hand-selected for daily wellness and gifting.",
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
    "title": "Turkish Apricot (Whole Dried)",
    "category": "Apricot (Zardalu)",
    "categoryHandle": "apricot-zardalu",
    "badge": "Imported",
    "rating": 4.8,
    "reviewCount": 104,
    "origin": "Turkey",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Plump, naturally sun-dried pitted Turkish apricots with velvety sweetness.",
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
    "title": "Jardalu (Apricot) Premium",
    "category": "Apricot (Zardalu)",
    "categoryHandle": "apricot-zardalu",
    "badge": "Tangy Sweet",
    "rating": 4.8,
    "reviewCount": 83,
    "origin": "Ladakh / Hunza",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Traditional dry Zardalu apricots ideal for snacking and Parsi/festive recipes.",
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
    "title": "Black Dates (Kimia)",
    "category": "Black Dates",
    "categoryHandle": "black-dates",
    "badge": "Best Seller",
    "rating": 4.8,
    "reviewCount": 198,
    "origin": "Iran",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Melt-in-mouth soft dark Kimia dates naturally sweet and rich in instant energy.",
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
    "title": "Dates Seedless (Lion / Oman)",
    "category": "Black Dates",
    "categoryHandle": "black-dates",
    "badge": "Seedless",
    "rating": 4.7,
    "reviewCount": 134,
    "origin": "Oman",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Ready-to-eat pitted soft dates great for smoothies, energy balls, and kids.",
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
    "title": "Red Dates Seedless",
    "category": "Red Khajur (Dates)",
    "categoryHandle": "red-khajur-dates",
    "badge": "Seedless",
    "rating": 4.8,
    "reviewCount": 69,
    "origin": "Saudi / UAE",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Chewy caramel-sweet red dates conveniently pitted for daily snacking.",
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
    "title": "Ajwa Khajur (Dates)",
    "category": "Black Dates",
    "categoryHandle": "black-dates",
    "badge": "Authentic",
    "rating": 5.0,
    "reviewCount": 145,
    "origin": "Medina",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Authentic soft dark Ajwa dates prized for their delicate prune-like richness.",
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
    "title": "Mabroom Khajur (Dates)",
    "category": "Black Dates",
    "categoryHandle": "black-dates",
    "badge": "Long Soft",
    "rating": 4.9,
    "reviewCount": 87,
    "origin": "Saudi Arabia",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Slender, mildly sweet chewy Mabroom dates packed in hygienic boxes.",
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
    "title": "Kharik (Dry Dates Yellow)",
    "category": "Dry Dates (Kharik)",
    "categoryHandle": "dry-dates-kharik",
    "badge": null,
    "rating": 4.8,
    "reviewCount": 109,
    "origin": "Rajasthan / Gujarat",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Traditional sun-dried yellow dates full of iron and natural warmth.",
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
    "title": "Kharik Pieces (Seedless)",
    "category": "Dry Dates (Kharik)",
    "categoryHandle": "dry-dates-kharik",
    "badge": "Ready to Blend",
    "rating": 4.7,
    "reviewCount": 61,
    "origin": "India",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Pitted dry date pieces ready to simmer in warm milk or grind into powder.",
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
    "title": "Saffron Kesar (Kashmiri Mongra)",
    "category": "Saffron (Kesar)",
    "categoryHandle": "saffron-kesar",
    "badge": "Pure A++",
    "rating": 5.0,
    "reviewCount": 176,
    "origin": "Pampore, Kashmir",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "100% pure Kashmiri Mongra saffron threads with deep crimson aroma and zero artificial dye.",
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
    "title": "Cardamom (Green Elaichi 8mm)",
    "category": "Cardamom (Elaichi)",
    "categoryHandle": "cardamom-elaichi",
    "badge": "Bold 8mm",
    "rating": 4.9,
    "reviewCount": 119,
    "origin": "Idukki, Kerala",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Aromatic bold 8mm green cardamom pods bursting with essential oils.",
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
    "title": "Charoli (Chironji)",
    "category": "Charoli",
    "categoryHandle": "charoli",
    "badge": "Traditional",
    "rating": 4.8,
    "reviewCount": 74,
    "origin": "Madhya Pradesh",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Delicate nutty chironji seeds essential for shrikhand, kheer, and festive sweets.",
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
    "title": "Hazelnuts (Roasted Whole)",
    "category": "Dry Fruits",
    "categoryHandle": "dry-fruits",
    "badge": "Gourmet",
    "rating": 4.8,
    "reviewCount": 66,
    "origin": "Turkey",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Crisp whole Turkish hazelnuts perfect for praline, spreads, and keto snacking.",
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
    "title": "Pecan Nuts (Halves)",
    "category": "Dry Fruits",
    "categoryHandle": "dry-fruits",
    "badge": "Gourmet",
    "rating": 4.9,
    "reviewCount": 58,
    "origin": "USA",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Buttery sweet whole pecan halves rich in heart-healthy monounsaturated fats.",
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
    "title": "Macadamia Nuts",
    "category": "Dry Fruits",
    "categoryHandle": "dry-fruits",
    "badge": "Exotic",
    "rating": 4.9,
    "reviewCount": 51,
    "origin": "Australia",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Creamy, velvety Australian macadamia kernels for luxury snacking.",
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
    "title": "Chilgoza (Pine Nuts)",
    "category": "Dry Fruits",
    "categoryHandle": "dry-fruits",
    "badge": "Rare Harvest",
    "rating": 4.9,
    "reviewCount": 92,
    "origin": "Kinnaur / Afghanistan",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Rare Himalayan & Afghan roasted pine nuts with delicate resinous sweetness.",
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
    "title": "Dry Fruits Mix (Premium)",
    "category": "DryFruit Mix",
    "categoryHandle": "dryfruit-mix",
    "badge": "Best Seller",
    "rating": 4.9,
    "reviewCount": 154,
    "origin": "AwadhMewa Signature Blend",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Signature blend of California almonds, W240 cashews, green raisins, pistachio & black grapes.",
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
    "title": "Masala Mix Nuts (Panchratna)",
    "category": "DryFruit Mix",
    "categoryHandle": "dryfruit-mix",
    "badge": "5-Nut Mix",
    "rating": 4.8,
    "reviewCount": 127,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Crunchy five-nut dry fruit medley lightly tossed in aromatic Indian spices.",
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
    "title": "Roasted Dryfruits Mix",
    "category": "DryFruit Mix",
    "categoryHandle": "dryfruit-mix",
    "badge": "Roasted",
    "rating": 4.9,
    "reviewCount": 111,
    "origin": "AwadhMewa Kitchen",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Dry-roasted lightly salted mix of almonds, cashews, pistachios, and walnuts.",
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
    "title": "Dried Cranberries (Whole)",
    "category": "Dried Fruits",
    "categoryHandle": "dried-fruits",
    "badge": "Berry Boost",
    "rating": 4.8,
    "reviewCount": 88,
    "origin": "USA",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Tangy-sweet ruby whole cranberries great for salads, trail mixes, and baking.",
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
    "title": "Dried Blueberry",
    "category": "Dried Fruits",
    "categoryHandle": "dried-fruits",
    "badge": "Antioxidant",
    "rating": 4.9,
    "reviewCount": 73,
    "origin": "USA",
    "shelfLife": "6 Months (Airtight Pack)",
    "description": "Juicy whole dried blueberries loaded with natural antioxidants.",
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
      text: "Fresh, wholesome and naturally nourishing — sourced from trusted farms.",
      image: "/images/banners/promo-dryfruits.jpg",
      href: "/collections/dry-fruits",
    },
  },
  { label: "Almonds", handle: "almonds-badam" },
  { label: "Cashews", handle: "cashew-nuts-kaju" },
  { label: "Pista", handle: "pista" },
  { label: "Raisins", handle: "raisins-kismis" },
  { label: "Walnuts", handle: "walnuts-akhrot" },
  { label: "Anjeer & Dates", handle: "dry-figs-anjeer" },
  { label: "Saffron", handle: "saffron-kesar" },
  { label: "DryFruit Mix", handle: "dryfruit-mix", badge: "Popular" },
  { label: "Dried Berries", handle: "dried-fruits" },
];

export const TESTIMONIALS = [
  {
    name: "Ananya Tiwari",
    city: "Ayodhya Dham, UP",
    rating: 5,
    quote: "Ordered Panchmeva, Kashmiri Kesar, and W180 Jumbo Kaju for Griha Pravesh pooja & prasad. Purest quality, vacuum-sealed freshness, and zero broken nuts!",
  },
  {
    name: "Raghavendra Singh",
    city: "Boring Road, Patna (Bihar)",
    rating: 5,
    quote: "AwadhMewa delivers authentic North Indian mandi quality right to Patna. Their Mamra Badam, Afghan Kishmish, and Kimia Dates are unmatched.",
  },
  {
    name: "Priya & Saurabh Mishra",
    city: "Gomti Nagar, Lucknow",
    rating: 5,
    quote: "Hygienic packing, uniform nut sizing, and honest UP rates. Our family orders all Diwali hampers, pooja dry fruits, and daily Roasted Pista from AwadhMewa.",
  },
];
