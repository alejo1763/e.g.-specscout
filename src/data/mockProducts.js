/**
 * MOCK DATASET — fictional brands/products so nothing here is a real claim about a real item.
 * The shape intentionally mirrors what you will map out of PA-API 5.0 GetItems/SearchItems
 * (see mapPaapiItem() in services/productService.js).
 *
 * Images are generated SVG placeholders. Under the Associates Operating Agreement, real product
 * images must come from PA-API (Images.Primary.Large.URL) — do not copy/scrape them.
 */

const svg = (emoji, hue) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="hsl(${hue},70%,96%)"/><stop offset="1" stop-color="hsl(${hue},60%,86%)"/>
      </linearGradient></defs>
      <rect width="1200" height="900" fill="url(#g)"/>
      <circle cx="600" cy="450" r="260" fill="hsl(${hue},60%,92%)" stroke="hsl(${hue},50%,78%)" stroke-width="4"/>
      <text x="600" y="540" font-size="300" text-anchor="middle">${emoji}</text>
    </svg>`
  );

// Single timestamp for the mock "fetch" — with PA-API, store the real time each price was retrieved.
const NOW = new Date().toISOString();

export const CATEGORIES = ['Electronics', 'Kitchen', 'Home Office', 'Audio', 'Tools', 'Beauty'];

export const MOCK_PRODUCTS = [
  {
    id: 'p1', asin: 'B0MOCK0001', category: 'Audio',
    title: 'NovaSound Q5 Wireless Noise-Cancelling Headphones', brand: 'NovaSound',
    rating: 4.6, reviewCount: 12840, price: 249.99, currency: 'USD', priceFetchedAt: NOW,
    image: svg('🎧', 215),
    highlights: ['Hybrid ANC with 8 microphones', 'Up to 40 hours battery (ANC on)', 'Multipoint Bluetooth 5.3, LDAC & AAC', 'Foldable, 254 g'],
    specs: { 'Type': 'Over-ear', 'Noise cancelling': 'Active (hybrid)', 'Battery life': '40 h', 'Charging': 'USB-C, 3 min = 3 h', 'Bluetooth': '5.3', 'Weight': '254 g', 'Water resistance': 'None' },
  },
  {
    id: 'p2', asin: 'B0MOCK0002', category: 'Audio',
    title: 'PulseBuds Pro True Wireless Earbuds', brand: 'PulseBuds',
    rating: 4.4, reviewCount: 9310, price: 129.0, currency: 'USD', priceFetchedAt: NOW,
    image: svg('🎵', 280),
    highlights: ['Adaptive ANC + transparency mode', '8 h per charge, 32 h with case', 'IPX5 sweat & splash resistant', 'Wireless charging case'],
    specs: { 'Type': 'In-ear', 'Noise cancelling': 'Active (adaptive)', 'Battery life': '8 h (32 h w/ case)', 'Charging': 'USB-C & Qi wireless', 'Bluetooth': '5.3', 'Weight': '5.4 g per bud', 'Water resistance': 'IPX5' },
  },
  {
    id: 'p3', asin: 'B0MOCK0003', category: 'Electronics',
    title: 'Lumina Air 14 Ultrabook, 16GB RAM / 512GB SSD', brand: 'Lumina',
    rating: 4.5, reviewCount: 3270, price: 899.0, currency: 'USD', priceFetchedAt: NOW,
    image: svg('💻', 200),
    highlights: ['14" 2.8K 120 Hz OLED display', '16 GB LPDDR5X, 512 GB NVMe SSD', 'Up to 17 h video playback', '1.2 kg aluminium chassis'],
    specs: { 'Display': '14" 2.8K OLED, 120 Hz', 'Processor': '8-core, 15 W class', 'Memory': '16 GB LPDDR5X', 'Storage': '512 GB NVMe', 'Battery life': '17 h', 'Weight': '1.2 kg', 'Ports': '2× USB-C (TB4), USB-A, HDMI 2.1' },
  },
  {
    id: 'p4', asin: 'B0MOCK0004', category: 'Electronics',
    title: 'Orbit Tab 11 Tablet with Stylus, 128GB', brand: 'Orbit',
    rating: 4.3, reviewCount: 5120, price: 379.99, currency: 'USD', priceFetchedAt: NOW,
    image: svg('📱', 160),
    highlights: ['11" 2K 120 Hz LCD', 'Stylus included, 4,096 pressure levels', '128 GB, microSD up to 1 TB', 'Quad speakers with spatial audio'],
    specs: { 'Display': '11" 2K LCD, 120 Hz', 'Processor': '8-core, 2.6 GHz', 'Memory': '8 GB', 'Storage': '128 GB + microSD', 'Battery life': '14 h', 'Weight': '498 g', 'Ports': 'USB-C 3.2' },
  },
  {
    id: 'p5', asin: 'B0MOCK0005', category: 'Kitchen',
    title: 'Chefora 6-in-1 Dual-Zone Air Fryer, 9 Qt', brand: 'Chefora',
    rating: 4.7, reviewCount: 22690, price: 119.95, currency: 'USD', priceFetchedAt: NOW,
    image: svg('🍟', 25),
    highlights: ['Two independent 4.5 Qt baskets', 'Sync Finish cooks two foods ready together', '6 modes: air fry, roast, bake, reheat, dehydrate, broil', 'Dishwasher-safe baskets'],
    specs: { 'Capacity': '9 Qt (2 × 4.5 Qt)', 'Power': '1,700 W', 'Temperature range': '95–230 °C', 'Cooking modes': '6', 'Dishwasher-safe parts': 'Yes', 'Dimensions': '40 × 38 × 31 cm', 'Weight': '7.9 kg' },
  },
  {
    id: 'p6', asin: 'B0MOCK0006', category: 'Kitchen',
    title: 'BrewMate Barista Espresso Machine with Grinder', brand: 'BrewMate',
    rating: 4.5, reviewCount: 6480, price: 549.0, currency: 'USD', priceFetchedAt: NOW,
    image: svg('☕', 30),
    highlights: ['Integrated conical burr grinder, 30 settings', '15-bar pump with PID temperature control', 'Steam wand for microfoam milk', '2 L removable water tank'],
    specs: { 'Capacity': '2 L water tank', 'Power': '1,600 W', 'Pump pressure': '15 bar', 'Grinder': 'Conical burr, 30 settings', 'Temperature control': 'PID', 'Dimensions': '33 × 32 × 40 cm', 'Weight': '9.4 kg' },
  },
  {
    id: 'p7', asin: 'B0MOCK0007', category: 'Home Office',
    title: 'ErgoRise Electric Standing Desk, 140×70 cm', brand: 'ErgoRise',
    rating: 4.6, reviewCount: 8740, price: 429.0, currency: 'USD', priceFetchedAt: NOW,
    image: svg('🪑', 150),
    highlights: ['Dual-motor, height 63–128 cm', '4 memory presets, anti-collision', 'Supports up to 120 kg', 'Bamboo desktop, steel frame'],
    specs: { 'Desktop size': '140 × 70 cm', 'Height range': '63–128 cm', 'Load capacity': '120 kg', 'Motors': 'Dual', 'Memory presets': '4', 'Lift speed': '38 mm/s', 'Weight': '38 kg' },
  },
  {
    id: 'p8', asin: 'B0MOCK0008', category: 'Home Office',
    title: 'Vertex 27" 4K IPS USB-C Monitor', brand: 'Vertex',
    rating: 4.5, reviewCount: 4190, price: 359.99, currency: 'USD', priceFetchedAt: NOW,
    image: svg('🖥️', 240),
    highlights: ['27" 3840×2160 IPS, 99% sRGB', 'USB-C with 90 W power delivery', 'Height, tilt, swivel & pivot stand', 'Built-in KVM switch'],
    specs: { 'Screen size': '27"', 'Resolution': '3840 × 2160', 'Panel': 'IPS', 'Refresh rate': '60 Hz', 'Color gamut': '99% sRGB', 'Ports': 'USB-C (90 W), HDMI 2.0, DP 1.4', 'Weight': '6.8 kg' },
  },
  {
    id: 'p9', asin: 'B0MOCK0009', category: 'Tools',
    title: 'TorqueMax 20V Brushless Cordless Drill/Driver Kit', brand: 'TorqueMax',
    rating: 4.8, reviewCount: 15320, price: 99.0, currency: 'USD', priceFetchedAt: NOW,
    image: svg('🔧', 45),
    highlights: ['Brushless motor, 60 N·m max torque', '2 × 2.0 Ah batteries + fast charger', '21 clutch positions, 13 mm metal chuck', 'Built-in LED work light'],
    specs: { 'Voltage': '20 V', 'Max torque': '60 N·m', 'Chuck size': '13 mm', 'Speed': '0–550 / 0–2,000 rpm', 'Battery': '2 × 2.0 Ah Li-ion', 'Motor': 'Brushless', 'Weight': '1.3 kg' },
  },
  {
    id: 'p10', asin: 'B0MOCK0010', category: 'Beauty',
    title: 'GlowSkin Sonic Facial Cleansing Brush', brand: 'GlowSkin',
    rating: 4.2, reviewCount: 7060, price: 59.0, currency: 'USD', priceFetchedAt: NOW,
    image: svg('✨', 330),
    highlights: ['Silicone head — gentler than bristles', '3 speed settings, 2-min auto timer', 'Waterproof (IPX7)', '300 min per USB-C charge'],
    specs: { 'Material': 'Medical-grade silicone', 'Speeds': '3', 'Water resistance': 'IPX7', 'Battery life': '300 min', 'Charging': 'USB-C', 'Auto timer': '2 min', 'Weight': '145 g' },
  },
];
