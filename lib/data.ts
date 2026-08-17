import images from "next/image";

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  stock: "In Stock" | "Low Stock" | "Sold Out";
  image: string;
  tag?: "Best Seller" | "New" | "Sale" | "Featured";
  description: string;
  benefits: string[];
  ingredients: string;
};

export const categories = [
  { name: "Skincare", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80", sub: ["Moisturizers", "Serums", "Sunscreens", "Face Wash", "Toners", "Masks"], count: 45 },
  { name: "Makeup",  image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80", sub: ["Foundation", "Lipstick", "Mascara", "Concealer", "Eyeshadow"], count: 38 },
  { name: "Haircare",  image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=800&q=80", sub: ["Shampoo", "Conditioner", "Hair Oils", "Hair Masks"], count: 28 },
  { name: "Fragrance",  image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80", sub: ["Perfumes", "Body Mist", "Deodorants"], count: 22 },
  { name: "Supplements",  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80", sub: ["Collagen", "Apple Cider Gummies", "Hair Vitamins", "Detox"], count: 31 },
  { name: "Accessories",  image: "https://images.unsplash.com/photo-1583241800698-e8ab01c8e2f9?w=800&q=80", sub: ["Brushes", "Beauty Sponges", "Mirrors"], count: 19 },
];

export const brands = [
  "The Ordinary", "CeraVe", "COSRX", "Beauty of Joseon", "Dr Rashel", "La Roche Posay",
  "Maybelline", "Neutrogena", "Cetaphil", "Simple", "Nivea", "L'Oréal Paris",
  "Vaseline", "Dove", "Garnier", "Bath & Body Works", "The Inkey List", "Good Molecules", "Axis-Y",
];

export const products: Product[] = [
  //skincare

  //the ordinary
  {
    
    slug: "Seamoss-gummies",
    name: "Sea Moss Gummies with Bladderwrack & Burdock Root",
    brand: "gummies",
    category: "Supplements",
    price: 1600,
    oldPrice: 2500,
    rating: 4.8,
    reviews: 312,
    stock: "In Stock",
    image: "/Gummies/seamoss-gummies.jpeg",
    tag: "Best Seller",
description:
  "A delicious Sea Moss Gummies supplement formulated with Irish Sea Moss, Bladderwrack, and Burdock Root to support digestion, gut health, metabolism, and overall wellness. This nutrient-rich formula complements a healthy diet and active lifestyle while helping reduce bloating and support weight management goals.",

benefits: [
  "Supports healthy digestion and gut health",
  "Helps reduce bloating for a flatter tummy",
  "Supports healthy metabolism",
  "Complements weight management goals",
  "Rich in essential minerals and antioxidants",
  "Delicious, easy-to-chew daily gummies"
],

ingredients:
  "Irish Sea Moss Extract, Bladderwrack Extract, Burdock Root Extract, Apple Cider Vinegar Powder, Pectin, Beetroot Powder, Vitamin B12, Natural Fruit Flavors, Citric Acid, Glucose Syrup, Sugar, Water.",}
,
{
  slug: "Dr.Rashel-serum",
    name: "Dr.Rashel Vitamin C Serum",
    brand: "Dr.Rashel",
    category: "Skincare",
    price: 550,
    oldPrice: 800,
    rating: 4.8,
    reviews: 312,
    stock: "In Stock",
    image: "/Serums/dr-rashel-vitamin-c-serum.jpg",
    tag: "Best Seller",
description:
  "A delicious Sea Moss Gummies supplement formulated with Irish Sea Moss, Bladderwrack, and Burdock Root to support digestion, gut health, metabolism, and overall wellness. This nutrient-rich formula complements a healthy diet and active lifestyle while helping reduce bloating and support weight management goals.",

benefits: [
  "Supports healthy digestion and gut health",
  "Helps reduce bloating for a flatter tummy",
  "Supports healthy metabolism",
  "Complements weight management goals",
  "Rich in essential minerals and antioxidants",
  "Delicious, easy-to-chew daily gummies"
],

ingredients:
  "Irish Sea Moss Extract, Bladderwrack Extract, Burdock Root Extract, Apple Cider Vinegar Powder, Pectin, Beetroot Powder, Vitamin B12, Natural Fruit Flavors, Citric Acid, Glucose Syrup, Sugar, Water.",



},
{
  slug: "Weight-controll-pills",
    name: "Weight Control Pills with Garcinia Cambogia & Green Tea Extract",
    brand: "gummies",
    category: "Supplements",
    price: 1600,
    oldPrice: 2500,
    rating: 4.8,
    reviews: 312,
    stock: "In Stock",
    image: "/Gummies/weight-control-pills.jpeg",
    tag: "Best Seller",
description:
  "A daily dietary supplement formulated with a blend of plant extracts, vitamins, and minerals to complement a balanced diet and active lifestyle. These capsules are designed to support general wellness and healthy weight management when used alongside nutritious eating habits and regular physical activity.",

benefits: [
  "Supports healthy weight management goals",
  "Complements a balanced diet and exercise routine",
  "Helps support normal metabolism",
  "Supports overall health and wellness",
  "Convenient daily capsule formula",
  "Easy to incorporate into your daily routine"
],

ingredients:
  "Green Tea Extract, Garcinia Cambogia Extract, Chromium Picolinate, L-Carnitine, Green Coffee Bean Extract, Vitamin B6, Vitamin B12, Black Pepper Extract (Piperine), Gelatin Capsule.",},




{
  slug: "Glucosamine-chondroitin-msm-pills",
    name: "Glucosamine Chondroitin MSM Pills for Joint Health",
    brand: "pills",
    category: "Supplements",
    price: 1650,
    oldPrice: 2500,
    rating: 4.8,
    reviews: 312,
    stock: "In Stock",
    image: "/Gummies/glucosamine.jpeg",
    tag: "Best Seller",
description:
  "A delicious Sea Moss Gummies supplement formulated with Irish Sea Moss, Bladderwrack, and Burdock Root to support digestion, gut health, metabolism, and overall wellness. This nutrient-rich formula complements a healthy diet and active lifestyle while helping reduce bloating and support weight management goals.",

benefits: [
  "Supports healthy digestion and gut health",
  "Helps reduce bloating for a flatter tummy",
  "Supports healthy metabolism",
  "Complements weight management goals",
  "Rich in essential minerals and antioxidants",
  "Delicious, easy-to-chew daily gummies"
],

ingredients:
  "Irish Sea Moss Extract, Bladderwrack Extract, Burdock Root Extract, Apple Cider Vinegar Powder, Pectin, Beetroot Powder, Vitamin B12, Natural Fruit Flavors, Citric Acid, Glucose Syrup, Sugar, Water."
,
},



{
  slug: "Maca-gummies",
    name: "Extreme Curve Maca Gummies",
    brand: "gummies",
    category: "Supplements",
    price: 1600,
    oldPrice: 2500,
    rating: 4.8,
    reviews: 312,
    stock: "In Stock",
    image: "/Gummies/maca-gummies-hip.jpeg",
    tag: "Best Seller",
description:
  "A premium Extreme Maca Gummies supplement formulated with Maca Root Extract and essential botanical ingredients to support overall wellness, energy, stamina, and natural body curves. These delicious gummies complement a balanced diet and active lifestyle while promoting vitality and confidence.",

benefits: [
  "Supports natural energy and stamina",
  "Promotes overall wellness and vitality",
  "Helps support healthy appetite",
  "Supports healthy hormone balance",
  "Complements body curve and hip enhancement goals when combined with proper nutrition and exercise",
  "Delicious, easy-to-chew daily gummies"
],

ingredients:
  "Maca Root Extract, Fenugreek Seed Extract, Pueraria Mirifica Extract, Black Maca Powder, Vitamin B6, Vitamin B12, Pectin, Natural Fruit Flavors, Citric Acid, Glucose Syrup, Sugar, Water.",
},
  {
    
    slug: "Maca-capsules",
    name: "Extreme Curve Maca Capsules",
    brand: "Capsules",
    category: "Supplements",
    price: 3500,
    oldPrice: 5000,
    rating: 4.8,
    reviews: 312,
    stock: "In Stock",
    image: "/Gummies/maca-butt-pills.jpeg",
    tag: "Best Seller",
description:
  "A premium Extreme Maca Gummies supplement formulated with Maca Root Extract and essential botanical ingredients to support overall wellness, energy, stamina, and natural body curves. These delicious gummies complement a balanced diet and active lifestyle while promoting vitality and confidence.",

benefits: [
  "Supports natural energy and stamina",
  "Promotes overall wellness and vitality",
  "Helps support healthy appetite",
  "Supports healthy hormone balance",
  "Complements body curve and hip enhancement goals when combined with proper nutrition and exercise",
  "Delicious, easy-to-chew daily gummies"
],

ingredients:
  "Maca Root Extract, Fenugreek Seed Extract, Pueraria Mirifica Extract, Black Maca Powder, Vitamin B6, Vitamin B12, Pectin, Natural Fruit Flavors, Citric Acid, Glucose Syrup, Sugar, Water."  },
  {
    slug: "the-ordinary-caffeine-solution-5",
    name: "Caffeine Solution 5% + EGCG",
    brand: "The Ordinary",
    category: "Skincare",
    price: 600,
    oldPrice: 900,
    rating: 4.6,
    reviews: 540,
    stock: "In Stock",
    image: "/Ordinary/caffeine_ordinary.jpg",
    tag: "Featured",
description:
  "A lightweight, water-based serum formulated with 5% Caffeine and highly purified EGCG (Epigallocatechin Gallatyl Glucoside) from green tea leaves to visibly reduce puffiness, dark circles, and signs of fatigue around the eye area while leaving the skin refreshed and energized.",

benefits: [
  "Reduces the appearance of dark circles",
  "Minimizes under-eye puffiness",
  "Refreshes tired-looking eyes",
  "Provides antioxidant protection",
  "Lightweight, fast-absorbing formula",
  "Suitable for daily morning and evening use"
],

ingredients:
  "Caffeine 5%, Epigallocatechin Gallatyl Glucoside (EGCG), Glycerin, Propanediol, Hyaluronic Acid, Sodium Hyaluronate, Water (Aqua)."  },
  {
    slug: "the-ordinary-niacinamide",
    name: "Niacinamide 10% + Zinc 1% Serum",
    brand: "The Ordinary",
    category: "Skincare",
    price: 600,
    oldPrice: 900,
    rating: 4.6,
    reviews: 210,
    stock: "In Stock",
    image: "/Ordinary/Niacinamide_the_Ordinary.jpg",
    tag: "Sale",
description:
  "A high-strength brightening serum formulated with 10% Niacinamide and 1% Zinc PCA to help reduce the appearance of blemishes, minimize pores, control excess oil, and improve overall skin clarity for a smoother, healthier-looking complexion.",

benefits: [
  "Reduces the appearance of blemishes",
  "Controls excess oil production",
  "Minimizes the look of enlarged pores",
  "Brightens uneven skin tone",
  "Improves skin texture and clarity",
  "Supports a healthier skin barrier"
],

ingredients:
  "Niacinamide 10%, Zinc PCA 1%, Glycerin, Tamarindus Indica Seed Gum, Pentylene Glycol, Isoceteth-20, Ethoxydiglycol, Phenoxyethanol, Chlorphenesin, Water (Aqua)."
},
{
    slug: "the-ordinary-hyaluronic-acid",
    name: "Hyaluronic Acid 2% + B5",
    brand: "The Ordinary",
    category: "Skincare",
    price: 600,
    oldPrice: 900,
    rating: 4.4,
    reviews: 145,
    stock: "Low Stock",
    image: "/Ordinary/hyaluronic_ordinary.jpg",
    tag: "New",
description:
  "A deeply hydrating serum formulated with multiple molecular weights of Hyaluronic Acid and Vitamin B5 to provide long-lasting hydration, improve skin elasticity, and leave the skin feeling soft, smooth, and plump without a greasy finish.",

benefits: [
  "Provides intense, long-lasting hydration",
  "Plumps and smooths the skin",
  "Improves skin elasticity",
  "Helps reduce the appearance of fine lines caused by dehydration",
  "Strengthens the skin's moisture barrier",
  "Lightweight, fast-absorbing formula suitable for all skin types"
],

ingredients:
  "Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Sodium Hyaluronate Crosspolymer, Hydrolyzed Sodium Hyaluronate, Hyaluronic Acid, Vitamin B5 (Panthenol), Glycerin, Pentylene Glycol, Citric Acid, Water (Aqua)."
  },

  {
    slug: "apple-cider-gummies",
    name: "Apple Cider Gummies",
    brand: "Gummies",
    category: "Supplements",
    price: 1600,
    oldPrice: 2500,
    rating: 4.6,
    reviews: 145,
    stock: "Low Stock",
    image: "/Gummies/apple-cider.jpeg",
    tag: "New",
    description:
  "Delicious Apple Cider Vinegar Gummies formulated with premium apple cider vinegar, vitamins, and natural fruit extracts to support healthy digestion, metabolism, and weight management without the strong taste of liquid vinegar. An easy and convenient daily wellness supplement for a healthier lifestyle.",

benefits: [
  "Supports healthy digestion",
  "Helps boost metabolism",
  "Assists in weight management goals",
  "Supports natural detoxification",
  "Promotes overall wellness and energy",
  "Great-tasting gummies with no vinegar aftertaste"
],

ingredients:
  "Apple Cider Vinegar Powder, Pectin, Vitamin B12, Folic Acid, Beetroot Extract, Pomegranate Extract, Natural Apple Flavor, Citric Acid, Glucose Syrup, Sugar, Water.",
  },
  {
    slug: "calcium-gummies",
    name: "Calcium Gummies",
    brand: "Gummies",
    category: "Supplements",
    price: 1600,
    oldPrice: 2500,
    rating: 4.6,
    reviews: 145,
    stock: "Low Stock",
    image: "/Gummies/calcium-gummies.jpeg",
    tag: "New",
description:
  "Delicious Calcium Gummies formulated with essential calcium and Vitamin D3 to support strong bones, healthy teeth, and proper muscle function. These easy-to-chew gummies provide a convenient and enjoyable way to meet your daily calcium needs for overall bone health.",

benefits: [
  "Supports strong bones and teeth",
  "Enhances calcium absorption with Vitamin D3",
  "Promotes healthy muscle function",
  "Supports overall bone density",
  "Easy-to-chew, great-tasting gummies",
  "Suitable for daily nutritional support"
],

ingredients:
  "Calcium Carbonate, Vitamin D3 (Cholecalciferol), Pectin, Glucose Syrup, Sugar, Natural Fruit Flavors, Citric Acid, Sodium Citrate, Coconut Oil, Carnauba Wax, Water."


  },
{
    slug: "collagen-gummies",
    name: "Multi Collagen Gummies",
    brand: "Gummies",
    category: "Supplements",
    price: 1400,
    oldPrice: 2000,
    rating: 4.6,
    reviews: 145,
    stock: "Low Stock",
    image: "/Gummies/collagen-gummies-multi.jpeg",
    tag: "New",
description:
  "A premium Multi Collagen Capsules supplement formulated with multiple collagen types to support healthy skin, hair, nails, joints, and bones. This advanced formula helps improve skin elasticity, strengthen connective tissues, and promote overall beauty and wellness from within.",

benefits: [
  "Supports healthy, youthful-looking skin",
  "Improves skin elasticity and hydration",
  "Promotes stronger hair and nails",
  "Supports healthy joints, bones, and cartilage",
  "Aids in connective tissue repair",
  "Convenient daily capsule formula"
],

ingredients:
  "Hydrolyzed Bovine Collagen Peptides (Types I & III), Chicken Collagen (Type II), Marine Collagen (Type I), Eggshell Membrane Collagen (Type V & X), Hyaluronic Acid, Vitamin C, Gelatin Capsule.",



},



  {
    slug: "the-ordinary-Glycolic-Acid-7",
    name: "Glycolic Acid 7% Toning Solution",
    brand: "The Ordinary",
    category: "Skincare",
    price: 1000,
    oldPrice: 1500,
    rating: 4.6,
    reviews: 145,
    stock: "Low Stock",
    image: "/Ordinary/Glycolic_the_ordinary.jpg",
    tag: "New",
    description: "A complete brightening routine with cleanser, toner, serum and cream infused with vitamin C.",
    benefits: ["Brightens dark spots", "Evens skin tone", "Antioxidant protection"],
    ingredients: "Vitamin C, Hyaluronic Acid, Vitamin E.",
  },
  {
    slug: "the-ordinary-sunscreen",
    name: "The Ordinary Mineral UV Filters SPF 30 with Antioxidants",
    brand: "The Ordinary",
    category: "Skincare",
    price: 900,
    rating: 4.9,
    reviews: 480,
    stock: "In Stock",
    image: "/Ordinary/ordinary_sunscreen.jpg",
    tag: "Best Seller",
description:
  "A lightweight broad-spectrum sunscreen formulated with SPF 30 to protect the skin from harmful UVA and UVB rays while providing all-day hydration. Its non-greasy, fast-absorbing formula leaves no white cast, making it suitable for daily use on all skin tones.",

benefits: [
  "Provides broad-spectrum SPF 30 sun protection",
  "Helps prevent sun damage and premature aging",
  "Hydrates and nourishes the skin",
  "Lightweight, non-greasy formula",
  "Leaves little to no white cast on the skin",
  "Suitable for daily use and all skin types"
],

ingredients:
  "Zinc Oxide, Titanium Dioxide, Homosalate, Octisalate, Glycerin, Squalane, Tocopherol (Vitamin E), Dimethicone, Water (Aqua)."
  },

  {
    slug: "Collagen-gummies",
    name: "Collagen Gummies",
    brand: "gummies",
    category: "Supplements",
    price: 1300,
    rating: 4.9,
    reviews: 480,
    stock: "In Stock",
    image: "/Gummies/collagen-gummies.jpeg",
    tag: "Best Seller",
description:
  "Delicious Collagen Gummies formulated with hydrolyzed collagen peptides, Vitamin C, and essential nutrients to support healthy skin, stronger hair, and healthier nails. These easy-to-chew gummies help improve skin elasticity, maintain hydration, and promote a youthful, radiant appearance from within.",

benefits: [
  "Supports healthy, glowing skin",
  "Improves skin elasticity and firmness",
  "Promotes stronger hair and nails",
  "Helps reduce the appearance of fine lines",
  "Supports healthy joints and connective tissues",
  "Delicious, easy-to-chew daily gummies"
],

ingredients:
  "Hydrolyzed Collagen Peptides, Vitamin C, Biotin, Pectin, Glucose Syrup, Sugar, Natural Fruit Flavors, Citric Acid, Sodium Citrate, Coconut Oil, Carnauba Wax, Water.",
  
  },
  {
    slug: "collagen-burn-powder",
    name: "Collagen with burn Powder",
    brand: "powder",
    category: "Supplements",
    price: 1500,
    rating: 4.9,
    reviews: 480,
    stock: "In Stock",
    image: "/Gummies/collagen-powder.jpeg",
    tag: "Best Seller",
description:
  "A premium Collagen with Burn Powder formulated with hydrolyzed collagen peptides and a metabolism-support blend to promote healthy skin, hair, nails, and joints while supporting fat metabolism and overall wellness. This delicious powder mixes easily into water or your favorite beverage, making it a convenient addition to your daily routine.",

benefits: [
  "Supports healthy, radiant skin",
  "Improves skin elasticity and hydration",
  "Promotes stronger hair and nails",
  "Supports healthy joints and connective tissues",
  "Helps support metabolism and weight management goals",
  "Easy-to-mix powder with a great-tasting formula"
],

ingredients:
  "Hydrolyzed Collagen Peptides, L-Carnitine, Green Tea Extract, Garcinia Cambogia Extract, Vitamin C, Hyaluronic Acid, Biotin, Natural Fruit Flavor, Citric Acid, Stevia Leaf Extract, Water-Soluble Fiber."
  },

  {
    slug: "Keto-weight-loss-gummies",
    name: "Keto Weight Loss Gummies",
    brand: "Gummies",
    category: "Supplements",
    price: 1600,
    rating: 4.9,
    reviews: 480,
    stock: "In Stock",
    image: "/Gummies/keto-weight-loss.jpeg",
    tag: "Best Seller",
description:
  "Delicious Keto Weight Loss Gummies formulated with Apple Cider Vinegar, BHB Ketones, and metabolism-supporting ingredients to complement a healthy diet and active lifestyle. These easy-to-chew gummies help support energy production, fat metabolism, and appetite control without the unpleasant taste of liquid supplements.",

benefits: [
  "Supports healthy weight management goals",
  "Helps support fat metabolism",
  "Provides BHB ketones for energy support",
  "Helps reduce cravings and control appetite",
  "Supports a ketogenic lifestyle",
  "Delicious, easy-to-chew daily gummies"
],

ingredients:
  "Beta-Hydroxybutyrate (BHB) Salts (Calcium, Magnesium, Sodium), Apple Cider Vinegar Powder, Green Tea Extract, Garcinia Cambogia Extract, Beetroot Powder, Pectin, Natural Fruit Flavors, Citric Acid, Glucose Syrup, Sugar, Water."


  },

  {
    slug: "Flat-tummy-gummies",
    name: "Flat Tummy Apple Cider Gummies",
    brand: "Gummies",
    category: "Supplements",
    price: 1600,
    rating: 4.9,
    reviews: 480,
    stock: "In Stock",
    image: "/Gummies/flat-tummy-gummies.jpeg",
    tag: "Best Seller",
description:
  "Delicious Flat Tummy Apple Cider Vinegar Gummies formulated with premium Apple Cider Vinegar, natural fruit extracts, and essential vitamins to support healthy digestion, reduce bloating, and complement your weight management journey. These easy-to-chew gummies provide a convenient alternative to liquid apple cider vinegar without the harsh taste.",

benefits: [
  "Supports healthy digestion",
  "Helps reduce bloating",
  "Supports weight management goals",
  "Helps boost natural metabolism",
  "Supports gut health and detoxification",
  "Great-tasting gummies with no vinegar aftertaste"
],

ingredients:
  "Apple Cider Vinegar Powder, Pectin, Beetroot Powder, Pomegranate Extract, Vitamin B12, Folic Acid, Natural Apple Flavor, Citric Acid, Glucose Syrup, Sugar, Water."
  },



  {
    slug: "natural-moisturizing-factors",
    name: "Natural Moisturizing Factors + HA",
    brand: "The Ordinary",
    category: "Skincare",
    price: 1000,
    oldPrice: 1500,
    rating: 4.3,
    reviews: 98,
    stock: "In Stock",
    image: "/Ordinary/moisturizing_factor_ordinary.jpg",
description:
  "A daily moisturizer formulated with Natural Moisturizing Factors (NMF) and Hyaluronic Acid to deliver immediate and long-lasting hydration while strengthening the skin's natural protective barrier. Its lightweight, non-greasy formula keeps the skin soft, smooth, and comfortably moisturized throughout the day.",

benefits: [
  "Provides long-lasting hydration",
  "Strengthens the skin's moisture barrier",
  "Prevents moisture loss",
  "Softens and smooths the skin",
  "Lightweight, non-greasy finish",
  "Suitable for all skin types, including sensitive skin"
],

ingredients:
  "Natural Moisturizing Factors (Amino Acids, PCA, Lactates, Urea, Sugars), Hyaluronic Acid, Glycerin, Ceramides, Phospholipids, Fatty Acids, Sodium PCA, Water (Aqua).",
  },
  {
    slug: "victorias-secret-bombshell",
    name: "Bombshell Eau de Parfum 50ml",
    brand: "Bath & Body Works",
    category: "Fragrance",
    price: 5400,
    oldPrice: 6800,
    rating: 4.7,
    reviews: 260,
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
    tag: "Sale",
    description: "A glamorous floral fragrance with notes of purple passionfruit, shangri-la peony and vanilla orchid.",
    benefits: ["Long-lasting wear", "Signature floral scent"],
    ingredients: "Alcohol Denat, Fragrance, Water.",
  },
  //cosrx
  {
    slug: "cosrx-advanced-snail-92-mucin-power-essence",
    name: "Advanced Snail 92% Mucin Power Essence",
    brand: "COSRX",
    category: "Skincare",
    price: 1400,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Cosrx/osrx_snail_essence.jpg",
    tag: "Best Seller",
description:
  "A lightweight, deeply hydrating essence powered by 96% Snail Secretion Filtrate to nourish, repair, and strengthen the skin barrier while improving elasticity and restoring a healthy, radiant complexion. Its fast-absorbing formula helps soothe irritation and leaves the skin soft, smooth, and plump.",

benefits: [
  "Provides deep, long-lasting hydration",
  "Repairs and strengthens the skin barrier",
  "Helps fade acne scars and post-blemish marks",
  "Improves skin elasticity and firmness",
  "Soothes irritated and sensitive skin",
  "Leaves the skin smooth, plump, and radiant"
],

ingredients:
  "Snail Secretion Filtrate 96%, Betaine, Sodium Hyaluronate, Panthenol, Allantoin, Arginine, Carbomer, Ethyl Hexanediol, Water (Aqua).",
  },
  {
    slug: "cosrx-2-set",
    name: "Cosrx cream + toner set",
    brand: "COSRX",
    category: "Skincare",
    price: 2200,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Cosrx/cosrx_cream_toner_set.jpg",
    tag: "Best Seller",
description:
  "A nourishing skincare set featuring the COSRX Toner and Moisturizing Cream, designed to hydrate, soothe, and strengthen the skin barrier. This daily duo helps balance the skin's moisture levels, improve texture, and leave the complexion soft, healthy, and radiant.",

benefits: [
  "Provides long-lasting hydration",
  "Strengthens and protects the skin barrier",
  "Soothes dryness and irritation",
  "Improves skin texture and elasticity",
  "Locks in moisture for a soft, smooth finish",
  "Suitable for daily use on all skin types"
],

ingredients:
  "Propolis Extract, Panthenol, Betaine, Glycerin, Hyaluronic Acid, Ceramides, Allantoin, Sodium Hyaluronate, Sunflower Seed Oil, Water (Aqua).",
  },
  {
    slug: "cosrx-advanced-cream",
    name: "Cosrx Advanced Snail 92 All-in-One Cream",
    brand: "COSRX",
    category: "Skincare",
    price: 1400,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Cosrx/cosrx-advanced-cream.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: ",cosrx-hyaluronic-acid-cream",
    name: "cosrx Hyaluronic Acid Intensive Cream",
    brand: "COSRX",
    category: "Skincare",
    price: 1400,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Cosrx/cosrx-hyaluronic.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: "cosrx-morning-cleanser",
    name: "Cosrx Morning Cleanser",
    brand: "COSRX",
    category: "Skincare",
    price: 1400,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Cosrx/cosrx-cleanser.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: "cosrx-sunscreen",
    name: "Cosrx Sunscreen",
    brand: "COSRX",
    category: "Skincare",
    price: 900,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Cosrx/cosrx-suncream.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: "sauvasine-black-soap",
    name: "Sauvasine Black Soap for Gray Hair",
    brand: "Sauvasine",
    category: "Haircare",
    price: 650,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/hair/Black-soap.jpeg",
    tag: "Best Seller",
description:
  "A natural hair cleansing bar formulated with botanical herbal extracts, bamboo charcoal, and nourishing plant ingredients to gently cleanse the scalp while helping to gradually restore the appearance of darker hair. It removes impurities, strengthens hair, and promotes healthier-looking, shinier strands with regular use.",

benefits: [
  "Helps gradually reduce the appearance of grey hair",
  "Deeply cleanses the scalp and removes buildup",
  "Strengthens and nourishes hair from the roots",
  "Promotes healthier, shinier hair",
  "Suitable for hair, beard, and eyebrows",
  "Gentle formula for all hair types"
],

ingredients:
  "Bamboo Charcoal, Ginseng Extract, Shea Butter, Ginger Extract, Polygonum Multiflorum Extract, Black Sesame Extract, Coconut Oil, Botanical Herbal Extracts, Glycerin, Water (Aqua).",
  }
  ,
  {
    slug: "cosrx-skincare-set",
    name: "Cosrx Skincare Set",
    brand: "COSRX",
    category: "Skincare",
    price: 4500,
    oldPrice: 6000,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Cosrx/cosrx_set.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: "cosrx-set-2",
    name: "Cosrx Set + Cleanser",
    brand: "COSRX",
    category: "Skincare",
    price: 4000,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Cosrx/680817668694431209.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },

  //ceravee
  {
    slug: "cerave-foaming-cleanser",
    name: "Foaming Cleanser Ceravee ",
    brand: "CeraVe",
    category: "Skincare",
    price: 2100,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Cosrx/cerave_foaming_cleanser.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: "cerave-moisturizing-cream",
    name: "Moisturizing Cream for Dry Skin",
    brand: "CeraVe",
    category: "Skincare",
    price: 1800,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Cosrx/ceravee-cream.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  //neutrogena
  {
    slug: "Kojic-3-piecer",
    name: "3in1 Kojic Acid Soap",
    brand: "Kojic",
    category: "Bath & Body",
    price: 600,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Soap/kojic-3-piece.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: "Kojic-acid-soap",
    name: "Kojic Acid Soap",
    brand: "Kojic",
    category: "Bath & Body",
    price: 600,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Soap/kojic.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: "asantee-tamarid-and-goat-milk-soap",
    name: "Asantee Tamarind and Goat Milk Soap",
    brand: "Asantee",
    category: "Bath & Body",
    price: 400,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Soap/asantee-tamarind-goat-milk-soap.jpg",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: "asantee-papaya-soap",
    name: "Asantee Papaya Soap",
    brand: "Asantee",
    category: "Bath & Body",
    price: 400,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Soap/asantee-papaya-soap.jpg",
    tag: "Best Seller",
description: "Asantee Papaya Soap gently cleanses, exfoliates, and brightens the skin for a smooth, radiant complexion.",
benefits: [
  "Brightens skin tone",
  "Removes dead skin cells",
  "Leaves skin soft and refreshed"
],
ingredients: "Papaya Extract, Vitamin C, Vitamin E, Coconut Oil, Glycerin.",  },
  {
    slug: "Beard-oil",
    name: "Dr.Rashel Beard Oil",
    brand: "Dr.Rashel",
    category: "Haircare",
    price: 550,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/hair/Beard-oil.png",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: "catherine-tea",
    name: "Catherine Tea",
    brand: "Tea",
    category: "Wellness",
    price: 950,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Gummies/catherine-tea.png",
    tag: "Best Seller",
    description: "A rich, non-greasy formula with 3 essential ceramides to restore the skin's protective barrier.",
    benefits: ["24-hour hydration", "Restores skin barrier", "Fragrance-free"],
    ingredients: "Ceramides NP, AP, EOP, Hyaluronic Acid, Petrolatum.",
  },
  {
    slug: "women-probiotic-gummies",
    name: "Women Probiotic Gummies",
    brand: "Winstown",
    category: "Supplements",
    price: 1500,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Gummies/probiotic.jpeg",
    tag: "Best Seller",
    description: "Women's Probiotic Gummies support digestive, immune, and intimate health with a delicious daily formula.",
benefits: [
  "Supports gut health",
  "Promotes vaginal flora balance",
  "Boosts immune health"
],
ingredients: "Probiotic Blend, Prebiotic Fiber, Cranberry Extract, Vitamin C.",
  },
  {
    slug: "collagen-up",
    name: "Collagen Up Leafe",
    brand: "Collagen",
    category: "Skincare",
    price: 1600,
    rating: 4.8,
    reviews: 620,
    stock: "In Stock",
    image: "/Gummies/collagenup.jpeg",
    tag: "Best Seller",
 description:
    "Collagen Up is a premium collagen supplement designed to support healthy skin, hair, nails, joints, and bones. Formulated with hydrolyzed collagen peptides, Vitamin C, and Hyaluronic Acid, it helps replenish the body's natural collagen levels while promoting skin hydration and overall connective tissue health.",
  benefits: [
    "Supports firmer, smoother, and more youthful-looking skin",
    "Helps reduce the appearance of fine lines and wrinkles",
    "Promotes stronger hair and healthier nails",
    "Supports joint flexibility and cartilage health",
    "Strengthens bones and connective tissues",
    "Enhances natural collagen production with Vitamin C",
    "Improves skin hydration with Hyaluronic Acid",
    "Easily absorbed for maximum effectiveness"
  ],
  ingredients: 
    "Hydrolyzed Collagen Peptides (Types I & III),Vitamin C (Ascorbic Acid),Hyaluronic Acid,Citric Acid (in flavored varieties),Natural Flavors,Stevia Leaf Extract (in flavored varieties),Vegetable Glycerin,Water (Aqua).",
  },
  //makeup
  //fragrance
  //supplements
  //accessories
  //wellness
];

export const testimonials = [
  { name: "Amara N.", rating: 5, text: "The packaging alone feels luxurious, and the products are 100% authentic. My skin has never looked better.", verified: true },
  { name: "Wanjiru K.", rating: 5, text: "Same day delivery in Nairobi actually happened same day. Ordering on WhatsApp was so easy.", verified: true },
  { name: "Diana M.", rating: 5, text: "I was skeptical about buying skincare online but Glamify's authenticity guarantee sold me. Repeat customer now.", verified: true },
];

export const blogPosts = [
  { title: "5 Skincare Ingredients Worth The Hype", excerpt: "From niacinamide to snail mucin, here's what actually works and why.", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80", date: "July 2026" },
  { title: "Building A Minimal Morning Routine", excerpt: "Less can be more — a five-step routine dermatologists actually recommend.", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80", date: "July 2026" },
  { title: "How To Layer Fragrance Like A Pro", excerpt: "Make your scent last all day with these simple layering techniques.", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80", date: "June 2026" },
];

export function formatKsh(amount: number) {
  return `Ksh ${amount.toLocaleString("en-KE")}`;
}
