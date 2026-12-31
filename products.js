// Blue Water Jewelry storefront starter. Replace demo products and configure keys before launch.
const products = [
 {
  "id": "zircon-drop-pendant",
  "name": "Zircon Drop Pendant",
  "category": "necklaces",
  "price": 34.95,
  "art": "necklace",
  "description": "A geometric drop pendant with zircon on a fine chain.",
  "material": "304 stainless steel, gold plated",
  "tag": "",
  "image": "https://img.nihaojewelry.com/fit-in/800x800/product/2021/12/1/1465883547402375168/Wholesale-Jewelry-Fashion-Geometric-Stainless-Steel-Titanium-Steel-Gold-Plated-Necklace.jpg"
 },
 {
  "id": "braided-bangle",
  "name": "Braided Bangle",
  "category": "bracelets",
  "price": 32.95,
  "art": "bracelet",
  "description": "An open bangle with a braided link design.",
  "material": "304 stainless steel",
  "tag": "",
  "image": "https://img.nihaojewelry.com/fit-in/800x800/product/2026/9/21/2102040280466329600/304-Stainless-Steel-Simple-Style-Bangle-Featuring-A-Braided-Design-With-Gold-Tone.jpg"
 },
 {
  "id": "grid-bangle",
  "name": "Grid Bangle",
  "category": "bracelets",
  "price": 34.95,
  "art": "bracelet",
  "description": "A wide-set bangle with a grid pattern.",
  "material": "304 stainless steel, gold plated",
  "tag": "",
  "image": "https://img.nihaojewelry.com/fit-in/800x800/product/2026/7/26/2081276872930496512/Grid-Pattern-Wristband-Bangle-In-304-Stainless-Steel-With-18K-Real-Gold-Plated-Finish-Simple-Style-For-Couples-Gold-Color.jpg"
 },
 {
  "id": "semicircle-bangle",
  "name": "Semicircle Bangle",
  "category": "bracelets",
  "price": 31.95,
  "art": "bracelet",
  "description": "A smooth, simple semicircle bangle.",
  "material": "304 stainless steel, gold plated",
  "tag": "",
  "image": "https://img.nihaojewelry.com/product/2025/3/21/1902991094765981696.jpg"
 },
 {
  "id": "classic-solid-earrings",
  "name": "Classic Solid Earrings",
  "category": "earrings",
  "price": 26.95,
  "art": "earrings",
  "description": "Stone-free everyday earrings in gold or silver tone.",
  "material": "304 stainless steel, gold plated",
  "tag": "",
  "image": "https://img.nihaojewelry.com/fit-in/800x800/product/2024/3/12/1767461904088961024/Solid-Color-Waterproof-Non-Tarnish-Earrings-For-Women-18K-Gold-Plated-304-Stainless-Steel-With-PVD-Coated-Finish-Stone-Free.jpg"
 },
 {
  "id": "geometric-hoops",
  "name": "Geometric Hoops",
  "category": "earrings",
  "price": 29.95,
  "art": "earrings",
  "description": "Sculptural hoops with a geometric profile.",
  "material": "304 stainless steel, gold plated",
  "tag": "",
  "image": "https://img.nihaojewelry.com/product/2024/12/14/1867760950149517312.png"
 },
 {
  "id": "pearl-round-drops",
  "name": "Pearl Round Drops",
  "category": "earrings",
  "price": 36.95,
  "art": "earrings",
  "description": "Round drop earrings with pearl detail.",
  "material": "304 stainless steel, gold plated, pearl inlay",
  "tag": "",
  "image": "https://img.nihaojewelry.com/product/2025/3/29/1905864953487822848.jpg"
 },
 {
  "id": "fine-geometric-ring",
  "name": "Fine Geometric Ring",
  "category": "rings",
  "price": 19.95,
  "art": "ring",
  "description": "A slim, simple geometric ring.",
  "material": "304 stainless steel, gold plated",
  "tag": "",
  "image": "https://img.nihaojewelry.com/product/2026/11/17/2122660685916803072.jpg"
 },
 {
  "id": "zircon-geometric-ring",
  "name": "Zircon Geometric Ring",
  "category": "rings",
  "price": 22.95,
  "art": "ring",
  "description": "A simple ring with zircon detail.",
  "material": "304 stainless steel, gold plated",
  "tag": "",
  "image": "https://img.nihaojewelry.com/product/2026/11/17/2122666816663851008.jpg"
 }
];
products.push(...[{"id": "butterfly-studs", "name": "Butterfly Studs", "category": "earrings", "price": 24.95, "art": "earrings", "description": "Small butterfly studs.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2024/10/26/1850019656992165888.jpg"}, {"id": "conch-studs", "name": "Conch Studs", "category": "earrings", "price": 26.95, "art": "earrings", "description": "Shell-shaped studs with a beachy feel.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/2/26/1894568563763712000.jpg"}, {"id": "leaf-studs", "name": "Leaf Studs", "category": "earrings", "price": 22.95, "art": "earrings", "description": "Simple leaf-shaped studs.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/2/18/1891677717003374592.jpg"}, {"id": "pearl-leaf-drops", "name": "Pearl Leaf Drops", "category": "earrings", "price": 29.95, "art": "earrings", "description": "Leaf drops with pearl detail.", "material": "304 stainless steel, gold plated, imitation pearl", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/3/13/1900162717222834176.jpg"}, {"id": "wave-bangle", "name": "Wave Bangle", "category": "bracelets", "price": 32.95, "art": "bracelet", "description": "A bangle with a soft wave design.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/5/5/1919287413830717440.png"}, {"id": "leaf-bangle", "name": "Leaf Bangle", "category": "bracelets", "price": 31.95, "art": "bracelet", "description": "A stone-free bangle with a leaf design.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/6/2/1929449226341847040.jpg"}]);
products.push(...[{"id": "gem-pendant", "name": "Gem Pendant", "category": "necklaces", "price": 36.95, "art": "necklace", "description": "A colourful gem pendant on a fine chain.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2026/4/7/2041341543733923840.jpg"}, {"id": "ocean-charm-necklace", "name": "Ocean Charm Necklace", "category": "necklaces", "price": 42.95, "art": "necklace", "description": "Shell, starfish and seahorse details.", "material": "304 stainless steel, gold plated, imitation pearl", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/12/29/2005530007891480576.jpg"}, {"id": "starfish-and-shell-chain", "name": "Starfish and Shell Chain", "category": "necklaces", "price": 38.95, "art": "necklace", "description": "A paperclip chain with beach charms.", "material": "304 stainless steel, gold plated, imitation pearl", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/12/31/2006291098103844864.png"}, {"id": "sun-and-moon-necklace", "name": "Sun and Moon Necklace", "category": "necklaces", "price": 37.95, "art": "necklace", "description": "A celestial pendant with pearl detail.", "material": "304 stainless steel, gold plated, imitation pearl", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/12/31/2006291567035420672.png"}, {"id": "twisted-snake-chain", "name": "Twisted Snake Chain", "category": "necklaces", "price": 34.95, "art": "necklace", "description": "A sleek twisted chain to wear alone or layered.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/12/29/2005715781161193472.jpg"}, {"id": "oval-link-chain", "name": "Oval Link Chain", "category": "necklaces", "price": 42.95, "art": "necklace", "description": "A chunky oval link necklace.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/12/25/2004153030278254592.jpg"}, {"id": "wave-bead-chain", "name": "Wave Bead Chain", "category": "necklaces", "price": 32.95, "art": "necklace", "description": "A fine chain with small wave-like beads.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2025/12/27/2004757279563452416.jpg"}, {"id": "braided-square-pendant", "name": "Braided Square Pendant", "category": "necklaces", "price": 39.95, "art": "necklace", "description": "A hollow pendant on a braided chain.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2026/1/2/2006957569851133952.jpg"}]);
products.push(...[{"id": "water-droplet-open-ring", "name": "Water Droplet Open Ring", "category": "rings", "price": 21.95, "art": "ring", "description": "An open ring with droplet shapes.", "material": "Gold-tone alloy", "tag": "New", "image": "https://img.nihaojewelry.com/product/2026/8/14/2088223510253146112.jpg"}, {"id": "irregular-ring", "name": "Irregular Ring", "category": "rings", "price": 21.95, "art": "ring", "description": "A ring with an uneven, organic shape.", "material": "Zinc alloy, electroplated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2026/12/23/2135530810365841408.jpg"}, {"id": "infinity-cuff", "name": "Infinity Cuff", "category": "bracelets", "price": 33.95, "art": "bracelet", "description": "An open cuff with an infinity shape.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2026/11/28/2126609831174475776.jpg"}, {"id": "heart-zirconia-bangle", "name": "Heart Zirconia Bangle", "category": "bracelets", "price": 29.95, "art": "bracelet", "description": "A bangle with a small heart and zirconia detail.", "material": "304 stainless steel, gold plated", "tag": "New", "image": "https://img.nihaojewelry.com/product/2026/11/29/2127014955575283712.jpg"}]);
