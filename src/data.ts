import { MenuItem, EventType, Testimonial, InstagramPost } from './types';
import birriaImg from './assets/images/BIRRIA.jpg';
import tacosImg from './assets/images/TACOS.jpg';
import tortillasImg from './assets/images/TORTILLAS.webp';
import salsaImg from './assets/images/SALSA.jpg';
import mangoImg from './assets/images/IMG_0345.png';
import horchataImg from './assets/images/IMG_0344.png';
import jamaicaImg from './assets/images/IMG_0346.png';
import limeImg from './assets/images/IMG_0347.png';
import melonImg from './assets/images/IMG_0348.png';
import pineappleImg from './assets/images/IMG_0349.png';
import tamarindoImg from './assets/images/IMG_0350.png';
import asadaImg from './assets/images/IMG_0353.png';
import polloAsadoImg from './assets/images/IMG_0354.jpeg';
import pastorImg from './assets/images/IMG_0356.png';
import polloFajitaImg from './assets/images/IMG_0357.jpeg';
import chorizoImg from './assets/images/IMG_0359.jpeg';
import lenguaImg from './assets/images/IMG_0363.png';
import oaxacanShrimpImg from './assets/images/IMG_0362.jpeg';
import beansAndRiceImg from './assets/images/IMG_0365.jpeg';
import hibachiImg from './assets/images/IMG_0367.jpeg';
import hibachiLogoImg from './assets/images/hibachi_logo.png';
import saladImg from './assets/images/salad_new.png';
import soupImg from './assets/images/soup_new.png';
import nySteakImg from './assets/images/ny_steak_new.png';
import chickenImg from './assets/images/chicken_new.png';
import shrimpImg from './assets/images/shrimp_new.png';
import scallopsImg from './assets/images/scallops_new.png';
import lobsterImg from './assets/images/lobster_new.png';
import friedRiceImg from './assets/images/fried_rice_new.png';
import grilledVeggiesImg from './assets/images/grilled_veggies_new.png';
import dippingSaucesImg from './assets/images/dipping_sauces_new.png';
import holidayHibachiPartyImg from './assets/images/holiday_hibachi_party.png';
import weddingHibachiPartyImg from './assets/images/wedding_hibachi_party.png';
import corporateHibachiPartyImg from './assets/images/corporate_hibachi_party.png';
import salsaBarImg from './assets/images/salsa_bar_condiments.png';
import condimentImg from './assets/images/CONDIMENTSSSS.png';

export const BUSINESS_INFO = {
  name: "R&J Catering",
  tagline: "Authentic Oaxacan Flavor for Every Celebration",
  location: "Santa Maria, CA",
  phone: "(805) 264-8782",
  phoneFormatted: "+18052648782",
  instagram: "https://www.instagram.com/rnjcatering/",
  instagramHandle: "@rnjcatering",
  story: "At R&J Catering, cooking is a heritage passed down through generations. Based in the beautiful Santa Maria Valley, we carry the culinary spirit of Oaxaca, Mexico. Our recipes are rooted in ancient traditions—from hand-pressing heirloom corn tortillas on the clay comal, to slow-roasting birria with indigenous chilies and preparing rich, complex moles. Our mission is to share the warmth, hospitality, and vibrant flavors of our family table with your guests at weddings, quinceañeras, and celebrations of any size.",
  logo: null
};

export const HIBACHI_BUSINESS_INFO = {
  name: "R&J Hibachi Grill",
  tagline: "Sizzling Teppanyaki & Interactive Culinary Shows Direct to Your Event",
  location: "Santa Maria, CA",
  phone: "(805) 264-8782",
  phoneFormatted: "+18052648782",
  instagram: "https://www.instagram.com/rnj_hibachi/",
  instagramHandle: "@rnj_hibachi",
  story: "At R&J Hibachi Grill, we bring the premium Japanese Teppanyaki steakhouse experience straight to your backyard, wedding, or corporate event. Our highly skilled, entertaining chefs combine culinary mastery with theatrical showmanship—performing blazing fire volcanos, knife-juggling tricks, and interactive sake/sauce targets, all while cooking premium steaks, tender chicken, and fresh seafood to sizzling perfection on our mobile high-heat flat-top grills.",
  logo: hibachiLogoImg
};

export const MENU_ITEMS: MenuItem[] = [
  // --- MAINS (Meat choices) ---
  {
    id: "meat-asada",
    name: "Artesanal Carne Asada",
    description: "Premium ranch-era beef, thin-cut and marinaded inside citrus juices, garlic clove, and Oaxacan dry rubs, then grilled over blazing hot live charcoal embers—a centerpiece of our buffet-style service.",
    category: "mains",
    ingredients: ["Citrus-Marinated Steak", "Live Charcoal Seared", "Sea Salt & Garlic Rub"],
    tags: ["Best Seller", "Live Charcoal Grill"],
    image: asadaImg
  },
  {
    id: "meat-pastor",
    name: "Classic Al Pastor",
    description: "Tender pork shoulder sliced thin, marinated in dry guajillo chilies, achiote paste, and warm spices, cooked until crispy on the edges and served with grilled pineapple, perfect for our buffet-style setup.",
    category: "mains",
    ingredients: ["Guajillo & Achiote Pork", "Flame Kissed", "Fresh Sweet Pineapple"],
    tags: ["Zesty & Sweet", "Flavor Burst"],
    image: pastorImg
  },
  {
    id: "meat-chorizo",
    name: "Chorizo Oaxaqueño",
    description: "Our robust house-recipe minced pork sausage ground with toasted ancho chilies, fresh garlic, vinegar, and ground cloves, griddle-fried to savory perfection for your buffet-style feast.",
    category: "mains",
    ingredients: ["Artisanal Pork Sausage", "Warm House Spices", "In-house Vinegar Cure"],
    tags: ["Robust & Savory", "Authentic Spice"],
    image: chorizoImg
  },
  {
    id: "meat-fajitas-pollo",
    name: "Sizzling Fajitas de Pollo",
    description: "Thick chicken breast strips sautéed on-site with sweet rainbow bell peppers, yellow onions, Mexican oregano, and freshly pressed garlic for a savory buffet-style addition.",
    category: "mains",
    ingredients: ["Tender Chicken Breast Strips", "Caramelized Peppers & Onions", "Mexican Oregano & Lime juice"],
    image: polloFajitaImg
  },
  {
    id: "meat-quesabirria",
    name: "Crispy Quesabirria",
    description: "Our signature tender slow-braised beef birria folded on a toasted corn tortilla with melted Monterey Jack cheese. Served with a piping hot cup of rich consomé dipping broth for an authentic buffet-style experience.",
    category: "mains",
    ingredients: ["Slow-braised Beef Birria", "Molten Monterey Cheese", "Crisp Comal Shell", "Consomé Dipping Broth"],
    tags: ["Signature Specialty", "Consomé Dipped"],
    image: birriaImg
  },
  {
    id: "meat-pollo-asado",
    name: "Pollo Asado",
    description: "Local chicken thighs bathed in sweet orange juice, ground achiote paste, cumin, and Mexican oregano, grilled to lock in flavor for our signature buffet-style service.",
    category: "mains",
    ingredients: ["Citrus Achiote Chicken", "Cumin & Oregano Glaze", "Flattop Sizzle"],
    tags: ["Lean & Juicy"],
    image: polloAsadoImg
  },
  {
    id: "meat-lengua",
    name: "Tender Lengua de Res",
    description: "Classic gourmet melt-in-your-mouth slow-simmered beef tongue cooked with peeled garlic, sweet bay leaves, and black peppercorns, gently seared on the grill for our buffet-style catering.",
    category: "mains",
    ingredients: ["Slow-Simmered Beef Tongue", "Garlic & Bay Leaf Broth", "Seared to Order"],
    tags: ["Traditional Gourmet", "Melt-In-Your-Mouth"],
    image: lenguaImg
  },
  {
    id: "meat-shrimp",
    name: "Camarones al Mojo de Ajo",
    description: "Plump, ocean-fresh Pacific shrimp sautéed in real country butter, fresh minced garlic, red chili pepper flakes, and finished with fresh-squeezed lime juices, served buffet-style.",
    category: "mains",
    ingredients: ["Sautéed Pacific Shrimp", "Garlic Butter Glaze", "Chili Pepper Flakes", "Fresh Lime Squeezes"],
    tags: ["Seafood Specialty", "Garlic Butter Sizzle"],
    image: oaxacanShrimpImg
  },

  // --- ACCOMPANIMENTS (Rice, beans, condiments, salsas etc.) ---
  {
    id: "side-handmade-tortillas",
    name: "Fresh Clay Comal Tortillas",
    description: "Organic yellow and blue corn heirloom masa hand-pressed live at your event and puffed beautifully on our fire-fed mobile clay comal setup.",
    category: "accompaniments",
    ingredients: ["Organic Heirloom Masa", "Pressed Live", "Clay Comal Puffed"],
    tags: ["100% Authentic", "Pressed Live"],
    image: tortillasImg
  },
  {
    id: "side-rice-beans",
    name: "Classic Rice & Beans (Arroz y Frijoles)",
    description: "Always included in our catering packages! Fluffy tomato-infused long-grain rice paired beautifully with slow-cooked whole pinto beans flavored with epazote herb.",
    category: "accompaniments",
    ingredients: ["Tomato Spanish Rice", "Slow-Cooked Pinto Beans", "Fresh Epazote Herb scent"],
    tags: ["Included Free", "Catering Staples"],
    image: beansAndRiceImg
  },
  {
    id: "side-toppings-bar",
    name: "Essential Taco Condiments Bar",
    description: "Four fresh condiments included in every buffet: freshly chopped cilantro, crisp sliced round radishes, juicy key lime wedges, and finely diced white onions.",
    category: "accompaniments",
    ingredients: ["Finely Chopped Cilantro", "Crisp Red Radish Slices", "Juicy Key Lime Wedges", "Diced Sweet White Onions"],
    tags: ["Included Free", "Fresh & Crisp"],
    image: condimentImg,
    brand: "mexican"
  },
  {
    id: "side-four-salsas",
    name: "Signature Four-Salsa Bar",
    description: "A gorgeous array of four distinct home-made salsas: Verde (charred tomatillos - mild), Guacamole (creamy cool - neutral), Roja (fire-roasted chile de árbol - spicy), and Orange (fiery habanero mash - super spicy).",
    category: "accompaniments",
    ingredients: ["Verde (Mild)", "Guacamole (Neutral)", "Roja (Spicy)", "Orange (Super Spicy)"],
    tags: ["Handcrafted", "Self-Serve Sizzlers"],
    image: salsaBarImg
  },

  // --- BEVERAGES ---
  {
    id: "bev-horchata",
    name: "Traditional Horchata",
    description: "Our signature ice-cold creamy white rice milk drink sweetened with Mexican cinnamon and real vanilla extract. Garnished perfectly with pecans and sweet melon slices.",
    category: "beverages",
    ingredients: ["Creamy Rice Milk Blend", "Ceylon Cinnamon & Vanilla", "Crushed Pecans & Melon topping"],
    tags: ["Tradición Oaxaqueña", "Cups, Lids, Straws & Ice Included"],
    image: horchataImg
  },
  {
    id: "bev-mango",
    name: "Mango Agua Fresca",
    description: "A wonderfully tropical and refreshing blend of perfectly ripe golden mangoes, ice cold filtered water, and natural sugar cane juice.",
    category: "beverages",
    ingredients: ["Sweet Golden Mangoes", "Purified Water", "Lime splash & Cane Sugar"],
    tags: ["Fruit Favorite", "Cups, Lids, Straws & Ice Included"],
    image: mangoImg
  },
  {
    id: "bev-jamaica",
    name: "Jamaica Flower (Hibiscus)",
    description: "Rich, floral, and pleasantly tart iced ruby red flower tea brewed from dried organic hibiscus sepals and sweet cane sugar. Keeps you refreshed all day.",
    category: "beverages",
    ingredients: ["Dried Hibiscus Petals", "Purified Water", "Sweet Cane Sugar"],
    tags: ["Tart & Refreshing", "Cups, Lids, Straws & Ice Included"],
    image: jamaicaImg
  },
  {
    id: "bev-lime",
    name: "Key Lime Agua Fresca (Limonada)",
    description: "Crisp and bracingly tart fresh-squeezed key lime lemonade made with local citrus and freshly plucked mint leaves for ultimate cooling.",
    category: "beverages",
    ingredients: ["Fresh Squeezed Key Limes", "Fresh Mint Leaves", "Pure Cane Sugar"],
    tags: ["Crisp Zesty Twist", "Cups, Lids, Straws & Ice Included"],
    image: limeImg
  },
  {
    id: "bev-pineapple",
    name: "Tropical Pineapple (Agua de Piña)",
    description: "Sweet, vibrant, and frothy tropical water blended lovingly utilizing fresh golden pineapples and ice.",
    category: "beverages",
    ingredients: ["Direct Crushed Pineapples", "Purified Water", "Sweet Cane Sugar"],
    tags: ["Sweet Golden Wave", "Cups, Lids, Straws & Ice Included"],
    image: pineappleImg
  },
  {
    id: "bev-tamarindo",
    name: "Hand-Strained Tamarindo",
    description: "Traditional Oaxacan sweet and sour beverage meticulously slow-boiled from organic dried tamarind pods and hand-strained.",
    category: "beverages",
    ingredients: ["Boiled Tamarind Extract", "Purified Water", "Organic Sweet Cane Sugar"],
    tags: ["Sweet & Tangy Class", "Cups, Lids, Straws & Ice Included"],
    image: tamarindoImg
  },
  {
    id: "bev-melon",
    name: "Cantaloupe Melon (Agua de Melón)",
    description: "Made from perfectly ripe sweet orange cantaloupe melons pulverized to a smooth, velvety hydrated summer splash.",
    category: "beverages",
    ingredients: ["Fresh Sweet Cantaloupe", "Filtered Fresh Water", "Sweet Cane Sugar"],
    tags: ["Velvet Cantaloupe", "Cups, Lids, Straws & Ice Included"],
    image: melonImg,
    brand: "mexican"
  },
  // --- HIBACHI MENU ITEMS ---
  {
    id: "hibachi-salad",
    name: "Spring Mix Salad",
    description: "Fresh, crisp spring mix greens served with our signature tangy ginger dressing.",
    category: "accompaniments",
    ingredients: ["Spring Mix Greens", "House Ginger Dressing"],
    tags: ["Fresh", "Included Free"],
    brand: "hibachi",
    image: saladImg
  },
  {
    id: "hibachi-soup",
    name: "Miso Soup",
    description: "Traditional savory miso broth with seaweed, tofu, and scallions.",
    category: "accompaniments",
    ingredients: ["Miso Broth", "Seaweed", "Tofu", "Scallions"],
    tags: ["Warm", "Included Free"],
    brand: "hibachi",
    image: soupImg
  },
  {
    id: "hibachi-steak",
    name: "New York Steak",
    description: "Premium choice New York Strip flame-seared on our mobile steel flat-top grill, finished with garlic butter and house soy reduction for our signature grill show.",
    category: "mains",
    ingredients: ["USDA New York Strip", "Garlic Butter", "Soy Reduction"],
    tags: ["Best Seller", "Teppanyaki"],
    brand: "hibachi",
    image: nySteakImg
  },
  {
    id: "hibachi-chicken",
    name: "Chicken",
    description: "Tender chicken breast marinated and griddled until juicy and caramelized, part of our high-energy grill show.",
    category: "mains",
    ingredients: ["Chicken Breast", "Teriyaki Glaze"],
    tags: ["Crowd Favorite", "Teppanyaki"],
    brand: "hibachi",
    image: chickenImg
  },
  {
    id: "hibachi-shrimp",
    name: "Shrimp",
    description: "Plump jumbo shrimp griddled on-site with sweet butter and fresh lemon.",
    category: "mains",
    ingredients: ["Jumbo Shrimp", "Butter", "Lemon"],
    tags: ["Seafood", "Teppanyaki"],
    brand: "hibachi",
    image: shrimpImg
  },
  {
    id: "hibachi-scallops",
    name: "Scallops",
    description: "Large, tender sea scallops seared to golden perfection on the flat-top.",
    category: "mains",
    ingredients: ["Sea Scallops", "Butter", "Lemon"],
    tags: ["Seafood", "Teppanyaki"],
    brand: "hibachi",
    image: scallopsImg
  },
  {
    id: "hibachi-lobster",
    name: "Lobster",
    description: "Succulent lobster tail prepared live on the grill for an elegant, luxury experience.",
    category: "mains",
    ingredients: ["Lobster Tail", "Garlic Butter"],
    tags: ["Luxury", "Teppanyaki"],
    brand: "hibachi",
    image: lobsterImg
  },
  {
    id: "hibachi-rice",
    name: "Stir Fried Rice",
    description: "Wok-style fried rice cooked on the griddle with eggs, butter, and seasonings.",
    category: "accompaniments",
    ingredients: ["Rice", "Eggs", "Butter", "Soy Sauce"],
    tags: ["Classic", "Included Free"],
    brand: "hibachi",
    image: friedRiceImg
  },
  {
    id: "hibachi-veggies",
    name: "Grilled Vegetable Mix",
    description: "A colorful medley of broccoli, white onions, carrots, green squash, and yellow squash sautéed with sesame oil.",
    category: "accompaniments",
    ingredients: ["Broccoli", "White Onions", "Carrots", "Green Squash", "Yellow Squash", "Sesame Oil"],
    tags: ["Healthy", "Included Free"],
    brand: "hibachi",
    image: grilledVeggiesImg
  },
  {
    id: "hibachi-sauces",
    name: "Artisanal Dipping Sauces",
    description: "A trio of our signature sauces: savory Soy, creamy Spicy Mayo, and bold Sriracha.",
    category: "accompaniments",
    ingredients: ["Soy Sauce", "Spicy Mayo", "Sriracha"],
    tags: ["Flavorful", "Included Free"],
    brand: "hibachi",
    image: dippingSaucesImg
  },
  {
    id: "hibachi-matcha",
    name: "Chilled Japanese Matcha Green Tea",
    description: "A super refreshing, ice-cold green tea made from premium stone-ground organic Uji Matcha, lightly sweetened with cane sugar and served over ice.",
    category: "beverages",
    ingredients: ["Uji Ceremonial Matcha", "Ice-cold Filtered Water", "Sweet Cane Sugar"],
    tags: ["Clean & Refreshing", "Cups, Lids, Straws & Ice Included"],
    brand: "hibachi"
  },
  {
    id: "hibachi-lemonade",
    name: "Ginger-Lime Japanese Lemonade",
    description: "A crisp and bracing lemonade made with fresh key limes, local citrus squeeze, and pressed raw organic ginger root extract for a fiery, cool punch.",
    category: "beverages",
    ingredients: ["Fresh Lime & Lemon Juice", "Pressed Organic Ginger", "Pure Sugar Cane"],
    tags: ["Zesty Heat Twist", "Cups, Lids, Straws & Ice Included"],
    brand: "hibachi"
  }
];

export const EVENT_TYPES: EventType[] = [
  {
    id: "weddings",
    title: "Elegant Weddings / Bodas",
    description: "Transform your special day with the grace and hospitality of Mexico. We offer beautiful table buffet spreads, live live-station taco bars, and custom plated catering designed to treat guests with legendary warmth.",
    icon: "Heart",
    highlightText: "Custom menu design, cocktail hours, and Oaxacan dessert stations.",
    brand: "mexican"
  },
  {
    id: "quinceaneras",
    title: "Dream Quinceañeras",
    description: "Celebrate this beautiful classic family milestone with abundance. Our hearty, traditional Oaxacan dishes and festive visual setups bring families together around amazing food that honors proud Mexican roots.",
    icon: "Crown",
    highlightText: "High-volume catering, customized guest-favorite taco bars, and fresh aguas frescas.",
    brand: "mexican"
  },
  {
    id: "birthdays-partys",
    title: "Fiestas & Private Gatherings",
    description: "Bring the fun and live sizzle of artisanal street tacos straight to your backyard. Our mobile comal griddle operators cook hot, custom-filled tacos right in front of your friends and family.",
    icon: "Sparkles",
    highlightText: "Live on-site grilling, infinite salsa bar setups, and interactive comal station.",
    brand: "mexican"
  },
  {
    id: "corporate",
    title: "Corporate & Milestones",
    description: "Impress your clients and team members in Santa Maria with exceptional food that stands out. We provide timely professional delivery, immaculate warm chafing dishes, and flawless setups for any business event.",
    icon: "Briefcase",
    highlightText: "Convenient package pricing, professional corporate setups, and punctual service.",
    brand: "mexican"
  },
  {
    id: "festivals-local",
    title: "Festivals & Large Scale",
    description: "With years of local experience, we possess the capacity, licensing, and professional speed to serve massive public gatherings. Keeping lines moving fast with premium flavor.",
    icon: "Calendar",
    highlightText: "Rapid hand-off times, health permit compliance, and community vibe.",
    brand: "mexican"
  },
  // --- HIBACHI EVENT TYPES ---
  {
    id: "hibachi-backyard",
    title: "Backyard Hibachi Shows",
    description: "Fire up your birthdays, graduations, or family reunions with high-energy Teppanyaki entertainment! Our chefs cook on mobile steel grills right in your backyard, with flying rice, fire volcano tricks, and sake games.",
    icon: "Flame",
    highlightText: "Interactive private chef shows, high-heat grilling, and sake / sauce targets.",
    brand: "hibachi"
  },
  {
    id: "hibachi-weddings",
    title: "Unforgettable Weddings",
    description: "Give your guests a spectacular wedding reception they will talk about for years! Combining premium steak and seafood with lively interactive dining that gets everyone cheering and participating.",
    icon: "Heart",
    highlightText: "Interactive cocktail stations, custom multi-meat platters, and theatrical showmanship.",
    brand: "hibachi",
    image: weddingHibachiPartyImg
  },
  {
    id: "hibachi-holiday",
    title: "Holiday Parties & Gatherings",
    description: "Celebrate the season with flair! We bring our festive high-heat grilling, interactive shows, and premium seasonal menus to your office, family, or community holiday event.",
    icon: "Sparkles",
    highlightText: "Festive interactive chef shows, seasonal menu options, and holiday cheer.",
    brand: "hibachi",
    image: holidayHibachiPartyImg
  },
  {
    id: "hibachi-corporate",
    title: "Corporate Milestones",
    description: "Ditch the boring cold sandwiches and elevate your business launch, team builder, or holiday dinner. We deliver clean, professional setups with fast, top-quality live cooking for teams of all sizes.",
    icon: "Briefcase",
    highlightText: "Sleek professional setup, high-volume capacity, and premium protein choices.",
    brand: "hibachi",
    image: corporateHibachiPartyImg
  },
  {
    id: "hibachi-vip",
    title: "Intimate Dinner / VIP Lounge",
    description: "Host an exclusive luxury experience. Perfect for private client dinners, proposals, or luxury get-togethers. Savor premium cuts like real A5 Wagyu beef and lobster tails cooked right at your table.",
    icon: "Sparkles",
    highlightText: "Personal chef service, premium wine & sake pairings, and luxury ingredients.",
    brand: "hibachi"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Elena Rodriguez-Vasquez",
    role: "Bride",
    location: "Santa Maria, CA",
    text: "We booked R&J Catering for our garden wedding of 180 guests in Santa Maria, and they absolutely blew everyone away! The hand-pressed tortillas made live on the comal were the talk of the night. Guests are still telling us it was the best food they have ever had at a wedding. The birria was out of this world, juicy and full of depth, and the Oaxacan mole tasted exactly like my grandmother's. Incredible service and heart!",
    rating: 5,
    date: "May 12, 2026",
    brand: "mexican"
  },
  {
    id: "test-2",
    name: "Marcus Miller",
    role: "Event Coordinator",
    location: "Orcutt, CA",
    text: "Professional, punctual, and remarkably passionate. As an event coordinator, I've worked with dozens of caterers, but R&J is on another level of hospitality. Their clay setups, elegant terracotta styling, and rustic presentation perfectly match high-end wedding and corporate vibes. Their Oaxacan Horchata is spectacular, and they handled a crowd of 300 seamlessly with fresh, hot quality.",
    rating: 5,
    date: "April 28, 2026",
    brand: "mexican"
  },
  {
    id: "test-3",
    name: "Carmen Lopez-Jimenez",
    role: "Mother of Quinceañera",
    location: "Nipomo, CA",
    text: "My daughter wanted a beautiful quinceañera celebration, and food was our top priority. R&J delivered on every single promise. The Tlayudas were a huge hit, crispy and sliced beautifully for guests, and the meat was seasoned to perfection. They worked with us patiently on the guest count and set up a beautiful Oaxacan textile display bar. Truly a family business with immense respect and care.",
    rating: 5,
    date: "June 2, 2026",
    brand: "mexican"
  },
  // --- HIBACHI TESTIMONIALS ---
  {
    id: "hibachi-test-1",
    name: "Sarah Jenkins",
    role: "Birthday Host",
    location: "Santa Maria, CA",
    text: "We hired R&J Hibachi Grill for my husband's 40th birthday party in our backyard and it was the highlight of the year! The chef had incredible energy, made everyone laugh, and the fire volcano show was spectacular. The steak and shrimp were so juicy and tender. Our guests are still raving about it! Best catering experience ever!",
    rating: 5,
    date: "June 14, 2026",
    brand: "hibachi"
  },
  {
    id: "hibachi-test-2",
    name: "David Chen",
    role: "HR Director",
    location: "Orcutt, CA",
    text: "For our corporate summer celebration, we wanted something more interactive than a buffet. R&J Hibachi Grill was absolutely perfect. They set up three grills in our courtyard, served 120 staff in record time, and put on a wonderful show. Extremely professional, exceptionally clean, and the Teppanyaki fried rice was phenomenal!",
    rating: 5,
    date: "May 29, 2026",
    brand: "hibachi"
  }
];

export const INSTAGRAM_MOCKS: InstagramPost[] = [
  {
    id: "ig-1",
    aspectText: "Bundle Deals coming all 2025! Book us for food AND bar and we will give you a deal ! 🥂🌮🥩🦐🦞🌶️",
    imageDescription: "Premium Oaxacan Catering & Craft Bar package deals",
    date: "December 22, 2024",
    link: "https://www.instagram.com/p/DD5PPJ9S2C2/",
    image: "/instagram/ig_1.png"
  },
  {
    id: "ig-2",
    aspectText: "Happy 4th of July everyone! Thank you for constantly keeping @rnjcatering busy even on the holidays! Happy Fourth from R&J family to yours 🎆 Stay safe and enjoy some tacos 🌮🎉 #R&JCatering\n#ATODAMADRE",
    imageDescription: "Happy July 4th celebrations and catering",
    date: "July 4, 2025",
    link: "https://www.instagram.com/p/DLtDbfUShtM/",
    image: "/instagram/ig_2.png"
  },
  {
    id: "ig-3",
    aspectText: "THANK YOU @805moreno FOR CHOOSING OUR AGUA FRESCAS..JAMAICA & PIÑA..ENJOY!\n#AGUAFRESCAS#RNJAGUASFRESCAS#PIÑA#JAMAICA#MANGO#GUAVA#TAMARINDO#HORCHATA#LIMONADA",
    imageDescription: "House-made refreshing Aguas Frescas",
    date: "June 13, 2021",
    link: "https://www.instagram.com/p/CQE7o2LBYDn/?img_index=1",
    image: "/instagram/ig_3.png"
  },
  {
    id: "ig-4",
    aspectText: "Introducing our now bottled Aguas Frescas! •Tamarindo, Mango, Piña, Limonada, Guava, Jamaica & Horchata• These are bursting with natural flavors, they won’t disappoint!\n\nWe will be giving FIVE of you the chance to win all seven flavors!\n\n•GIVEAWAY RULES•\n1. Follow our page\n2. Tag 2 friends\n3. Repost this on your story\n\nWe’ll be announcing the FIVE winners on Sunday! Good luck & Thank You for your support! 🙌🏼",
    imageDescription: "Our handcrafted bottled Aguas Frescas lineup",
    date: "March 10, 2021",
    link: "https://www.instagram.com/p/CMRDqpXBu7Y/",
    image: "/instagram/ig_4.png"
  },
  {
    id: "ig-5",
    aspectText: "Always accepting last minute bookings. Christmas parties, New Year’s parties, corporate events, baptisms, birthdays, bachelors/ bachelorette, divorce parties wherever you need, we’ll feed. Hit us up!",
    imageDescription: "Last minute private event bookings and parties",
    date: "December 17, 2024",
    link: "https://www.instagram.com/p/DDtY61RxhWA/?img_index=1",
    image: "/instagram/ig_5.png"
  },
  {
    id: "ig-6",
    aspectText: "Thank you for having @rnjcatering at your private special event..\n#RNJCATERING#TACOS#QUESADILAS#QUESABIRRIA#PASTOR#",
    imageDescription: "Fresh hot catering setups for your private event",
    date: "August 13, 2022",
    link: "https://www.instagram.com/p/ChOVcqhrklZ/?img_index=1",
    image: "/instagram/ig_6.png"
  }
];

export const HIBACHI_INSTAGRAM_MOCKS: InstagramPost[] = [
  {
    id: "hibachi-ig-2",
    aspectText: "Habachi for Becky’s 30th birthday ! 🎂",
    imageDescription: "Habachi for Becky’s 30th birthday",
    date: "Oct 16, 2025",
    link: "https://www.instagram.com/p/DP4ig2ckmUm/",
    image: "/instagram/becky_birthday_hibachi.png"
  },
  {
    id: "hibachi-ig-3",
    aspectText: "Your 1st choice for Hibachi @naynayglamhustler 35th birthday / Galentines celebration 💓🎂",
    imageDescription: "Hibachi birthday celebration",
    date: "Feb 13, 2025",
    link: "https://www.instagram.com/p/DGC060VRVqX/",
    image: "/instagram/naynayglamhustler_birthday.png"
  },
  {
    id: "hibachi-ig-4",
    aspectText: "Bundle Deals coming all 2025! Book us for food AND bar and we will give you a deal ! 🥂🌮🥩🦐🦞🌶️",
    imageDescription: "Premium Oaxacan Catering & Craft Bar package deals",
    date: "December 22, 2024",
    link: "https://www.instagram.com/p/DD5PPJ9S2C2/",
    image: "/instagram/ig_1.png"
  },
  {
    id: "hibachi-ig-5",
    aspectText: "Birthday dinner the RnJ way!🥩🍽️🍤🍚 Thank you for letting us host your family! As always we bring everything for your dinner. Tables, chairs, plates, utensils. etc! We do any and all events! Book with RnJ today! 🥢",
    imageDescription: "Birthday dinner the RnJ way",
    date: "Jan 26, 2026",
    link: "https://www.instagram.com/p/DT_9ZL-kV23/",
    image: "/instagram/birthday_dinner_rnj.png"
  },
  {
    id: "hibachi-ig-6",
    aspectText: "Such a great time celebrating Abby’s birthday! Thank you, Stephanie @slostay, for having us!",
    imageDescription: "Abby's birthday celebration",
    date: "Feb 25, 2026",
    link: "https://www.instagram.com/p/DVNIZ2qkenv/",
    image: "/instagram/abby_birthday.png"
  },
  {
    id: "hibachi-ig-7",
    aspectText: "Valentines day the right way 🥢",
    imageDescription: "Valentines day celebration",
    date: "Feb 14, 2026",
    link: "https://www.instagram.com/p/DUw6HI1EdZR/",
    image: "/instagram/valentines_day_hibachi.png"
  }
];
