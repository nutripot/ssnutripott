import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'eggs',
    number: '01',
    title: 'FARM FRESH EGGS',
    tagline: 'Freshness in Every Bite',
    description:
      'Discover naturally nutritious farm-fresh eggs, carefully selected for your everyday healthy lifestyle.',
    price: '$4.99',
    unit: 'Pack of 12 Eggs',
    rawPrice: 4.99,
    inrPrice: 140,
    benefits: [
      'High-quality protein',
      'Wholesome everyday nutrition',
      'Fresh and versatile'
    ],
    image: new URL('../assets/images/farm_fresh_eggs_1793772854144.jpg', import.meta.url).href,
    alt: 'Farm fresh brown and speckled white eggs in a rustic artisanal bowl',
    nutrition: {
      calories: '72 kcal / egg',
      protein: '6.3g',
      carbs: '0.4g',
      fat: '4.8g',
      keyHighlight: 'Rich in Choline & Vitamin D3'
    },
    details: {
      origin: 'Free-range sustainable poultry farms',
      shelfLife: '21 days refrigerated at 4°C',
      storage: 'Keep refrigerated in original packaging',
      dietary: ['100% Free-Range', 'Antibiotic-Free', 'Non-GMO Feed'],
      servingSuggestion: 'Perfect for morning poached eggs, baked frittatas, or wholesome soufflés.'
    },
    accentColor: '#8B4D27'
  },
  {
    id: 'ragi-java',
    number: '02',
    title: 'TRADITIONAL RAGI JAVA',
    tagline: 'Traditional Goodness in Every Sip',
    description:
      'Enjoy the goodness of traditional finger millet with a delicious, nourishing drink.',
    price: '$6.50',
    unit: '500g Stone-ground Jar',
    rawPrice: 6.50,
    inrPrice: 190,
    benefits: [
      'Naturally rich in calcium',
      'Source of dietary fibre',
      'Traditional wholesome nutrition'
    ],
    image: new URL('../assets/images/traditional_ragi_java_1793772856868.jpg', import.meta.url).href,
    alt: 'Traditional hot ragi java finger millet drink in an artisanal ceramic mug with scattered grains',
    nutrition: {
      calories: '115 kcal / 100ml',
      protein: '4.2g',
      carbs: '19.5g',
      fat: '1.1g',
      keyHighlight: '344mg Calcium per 100g'
    },
    details: {
      origin: 'Heritage organic rain-fed millets',
      shelfLife: '6 months stored in cool dark pantry',
      storage: 'Airtight container away from direct sunlight',
      dietary: ['Gluten-Free', 'High Calcium', 'Zero Refined Sugars'],
      servingSuggestion: 'Whisk with warm buttermilk and roasted cumin, or warm organic milk and a drizzle of raw forest honey.'
    },
    accentColor: '#63391F'
  },
  {
    id: 'sprouts',
    number: '03',
    title: 'FRESH HEALTHY SPROUTS',
    tagline: 'Freshness Meets Nutrition',
    description:
      'Enjoy fresh, naturally sprouted goodness for a wholesome and balanced lifestyle.',
    benefits: [
      'Plant-based nutrition',
      'Source of fibre',
      'Fresh and versatile'
    ],
    price: '$3.99',
    unit: '250g Harvest Box',
    rawPrice: 3.99,
    inrPrice: 120,
    image: new URL('../assets/images/fresh_healthy_sprouts_1793772856234.jpg', import.meta.url).href,
    alt: 'Vibrant fresh green moong sprouts with tender leaves and morning dewdrops in a stone bowl',
    nutrition: {
      calories: '31 kcal / 100g',
      protein: '3.1g',
      carbs: '5.9g',
      fat: '0.2g',
      keyHighlight: 'Active Enzymes & Vitamin C Boost'
    },
    details: {
      origin: 'Hydroponically cultivated non-GMO whole pulses',
      shelfLife: '5 days refrigerated at 2-5°C',
      storage: 'Keep vented and chilled in crisper drawer',
      dietary: ['Raw Living Food', 'Enzyme Rich', 'Vegan Certified'],
      servingSuggestion: 'Toss into crisp heirloom salads with lemon and cold-pressed olive oil, or steam lightly with sea salt.'
    },
    accentColor: '#3A6332'
  },
  {
    id: 'oats-bowl',
    number: '04',
    title: 'OATS BOWL',
    tagline: 'Warm Energy & Fibre Rich',
    description:
      'Warm rolled oats gently simmered to creamy perfection, garnished with toasted almonds, chia seeds, fresh blueberries, banana slices, and a swirl of golden raw forest honey.',
    benefits: [
      'Heart-healthy beta-glucan fibre',
      'Sustained slow-burn morning energy',
      'Antioxidant-dense fresh berries & nuts'
    ],
    price: '$4.50',
    unit: 'Artisanal Harvest Bowl',
    rawPrice: 4.50,
    inrPrice: 150,
    image: new URL('../assets/images/oats_bowl_1793804368665.jpg', import.meta.url).href,
    alt: 'Warm creamy rolled oats bowl with almonds, chia seeds, blueberries and wild honey',
    nutrition: {
      calories: '240 kcal / bowl',
      protein: '7.8g',
      carbs: '38g',
      fat: '5.2g',
      keyHighlight: 'High Beta-Glucan Soluble Fibre'
    },
    details: {
      origin: 'Organic whole rolled grains & wildflower honey',
      shelfLife: 'Prepared fresh upon order',
      storage: 'Enjoy warm or chilled',
      dietary: ['100% Whole Grain', 'High Fibre', 'Vegetarian'],
      servingSuggestion: 'Enjoy freshly prepared at sunrise for calm digestive comfort and lasting endurance.'
    },
    accentColor: '#9C6644'
  },
  {
    id: 'bread-omlet',
    number: '05',
    title: 'BREAD OMLET',
    tagline: 'Golden Toast & Fluffy Farm Eggs',
    description:
      'Fluffy double eggs whisked with garden fresh coriander, sweet red onions, and mild green chillies, enveloped inside golden-toasted artisanal whole-wheat bread.',
    benefits: [
      '16.5g complete bioavailable protein',
      'Whole grain dietary complex carbs',
      'Fresh farm coriander & natural spices'
    ],
    price: '$3.75',
    unit: 'Double Egg Herb Toast',
    rawPrice: 3.75,
    inrPrice: 110,
    image: new URL('../assets/images/bread_omlet_1793804381941.jpg', import.meta.url).href,
    alt: 'Golden whole wheat toasted bread folded with fluffy farm fresh herb omelet and relish',
    nutrition: {
      calories: '310 kcal / serving',
      protein: '16.5g',
      carbs: '28g',
      fat: '12g',
      keyHighlight: '16.5g High-Bioavailability Protein'
    },
    details: {
      origin: 'Pasture-raised poultry & organic stone-ground bread',
      shelfLife: 'Served hot from the skillet',
      storage: 'Best enjoyed immediately',
      dietary: ['High Protein', 'Antibiotic-Free Eggs', 'Zero Trans Fats'],
      servingSuggestion: 'Pair with warm pepper herbal tea or spiced ginger infusion.'
    },
    accentColor: '#B47A4D'
  },
  {
    id: 'ragi-idly',
    number: '06',
    title: 'RAGI IDLY',
    tagline: 'Ancient Grain Steamed Goodness',
    description:
      'Naturally fermented batter of heirloom finger millet (ragi) and urad dal, steam-cooked into fluffy, pillowy idlis. Served alongside freshly ground coconut chutney and roasted tomato chutney.',
    benefits: [
      'Steamed zero-oil digestive comfort',
      'Exceptional natural bone-calcium',
      'Fermented probiotic gut nourishment'
    ],
    price: '$4.25',
    unit: 'Plate of 4 Steamed Idlis',
    rawPrice: 4.25,
    inrPrice: 130,
    image: new URL('../assets/images/ragi_idly_1793804396109.jpg', import.meta.url).href,
    alt: 'Steamed dark purple-brown ragi finger millet idlis on banana leaf with fresh chutneys',
    nutrition: {
      calories: '160 kcal / 2 idlis',
      protein: '5.4g',
      carbs: '32g',
      fat: '1.2g',
      keyHighlight: 'Fermented Gut-Friendly Probiotics'
    },
    details: {
      origin: 'Heritage rain-fed millets from dryland farmers',
      shelfLife: 'Steamed freshly on order',
      storage: 'Best consumed piping hot',
      dietary: ['Gluten-Friendly', 'Fermented Probiotics', 'Steamed Oil-Free'],
      servingSuggestion: 'Dip into freshly ground raw coconut chutney with tempered mustard and curry leaves.'
    },
    accentColor: '#63391F'
  },
  {
    id: 'banana-toast',
    number: '07',
    title: 'LOADED BANANA NUT-BUTTER TOAST',
    tagline: 'Crunchy, Creamy & Energizing',
    description:
      'Crusty sourdough toast generously layered with artisanal roasted peanut and almond nut butter, crowned with sweet banana rounds, toasted walnuts, pumpkin seeds, chia seeds, and raw honey.',
    benefits: [
      'Heart-protective monounsaturated plant fats',
      'High natural potassium & magnesium',
      'Crunchy multi-seed vitality boost'
    ],
    price: '$4.75',
    unit: 'Loaded Sourdough Slice',
    rawPrice: 4.75,
    inrPrice: 160,
    image: new URL('../assets/images/banana_toast_1793804409178.jpg', import.meta.url).href,
    alt: 'Loaded sourdough toast with creamy nut butter, banana slices, walnuts, seeds and honey drizzle',
    nutrition: {
      calories: '345 kcal / slice',
      protein: '10.2g',
      carbs: '44g',
      fat: '15.8g',
      keyHighlight: 'Brain-Fueling Omega-3 & Potassium'
    },
    details: {
      origin: 'Slow-fermented sourdough & stone-milled nut butter',
      shelfLife: 'Crafted fresh upon order',
      storage: 'Enjoy crisp and fresh',
      dietary: ['Plant Energy', 'Zero Palm Oil', 'Natural Forest Honey'],
      servingSuggestion: 'An invigorating pre-workout breakfast or clean mid-day revitalizer.'
    },
    accentColor: '#8B4D27'
  }
];
