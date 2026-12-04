import type { RegionGuide } from '../types/editorial';

export const REGIONS: RegionGuide[] = [
  {
    slug: 'africa',
    name: 'Africa',
    coordinatesLabel: '9° N – 34° S · Continent of 54 Nations',
    tagline: 'From West African pepper-tomato stews and fermented locust bean to Ethiopian injera and North African preserved citrus.',
    introduction:
      'African culinary traditions span vastly different climates, coastlines, and agricultural histories. Rather than a single cuisine, the continent encompasses millet and sorghum porridges of the Sahel, spicy smoked-fish palm stews along the Gulf of Guinea, Ethiopian highland teff ferments, Swahili coast coconut-cardamom curries, and Maghrebi tagines.',
    foodHistory:
      'Indigenous grains such as teff, sorghum, fonio, and African rice (Oryza glaberrima) anchored regional cooking millennia before transatlantic trade introduced tomatoes, chili peppers, cassava, and maize—crops that local cooks transformed into distinctive foundations like West African obe ata.',
    cookingTraditions: [
      'Slow reduction of blended pepper, onion, and tomato bases until oil separates cleanly.',
      'Fermentation of locust beans (iru / dawadawa), cassava, and teff batter for sour depth.',
      'Charcoal grilling and clay-pot braising across coastal and inland markets.',
    ],
    commonIngredients: ['Fonio', 'Teff', 'Scotch bonnet (ata rodo)', 'Red palm oil', 'Locust bean (iru)', 'Tamarind', 'Plantains'],
    subCuisines: [
      {
        name: 'West African Coastal & Inland Kitchens',
        area: 'Senegal, Ghana, Nigeria, Côte d’Ivoire',
        description: 'Celebrated for smoky party jollof, peanut-enriched mafe, fermented dawadawa broths, and fried sweet plantains.',
        signatureDishes: ['Thieboudienne', 'Smoky Party Jollof', 'Egusi & Pounded Yam'],
      },
      {
        name: 'Horn of Africa Highland Table',
        area: 'Ethiopia & Eritrea',
        description: 'Built around spongy fermented teff injera sharing platters, berbere-spiced stews, and spiced clarified butter (niter kibbeh).',
        signatureDishes: ['Doro Wat', 'Misir Wot', 'Shiro'],
      },
      {
        name: 'Maghreb & North African Coast',
        area: 'Morocco, Tunisia, Algeria',
        description: 'Hand-rolled semolina couscous, preserved Meyer lemons, harissa chili paste, saffron, and slow-simmered earthenware tagines.',
        signatureDishes: ['Preserved Lemon Tagine', 'Couscous Royale', 'Shakshuka'],
      },
    ],
    mediaId: 'west_african_jollof',
    mapPosition: { x: 52, y: 54 },
  },
  {
    slug: 'europe',
    name: 'Europe',
    coordinatesLabel: '36° N – 71° N · Maritime & Alpine Basins',
    tagline: 'Alpine cheeses, stone-milled sourdough loaves, handmade egg pasta, and coastal shellfish traditions.',
    introduction:
      'European regional cooking divides along climate lines: olive oil, citrus, and durum wheat along the Mediterranean littoral; cultured butter, rye, wild mushrooms, and root cellars across central and northern latitudes.',
    foodHistory:
      'Monastic cheese cellars, municipal bread guilds, and coastal salt pans shaped preservation techniques that still define European regional identity—from aged Parmigiano Reggiano in Emilia-Romagna to wild-fermented country loaves in France.',
    cookingTraditions: [
      'Natural sourdough leavening and stone-milled grain baking.',
      'Hand-rolled fresh egg pasta (sfoglia) finished in starchy pasta-water emulsions.',
      'Classic pan reduction sauces mounted with cold cultured butter (beurre blanc).',
    ],
    commonIngredients: ['Tipo 00 & Stone-Milled Wheat', 'Cultured Butter', 'Parmigiano Reggiano', 'Chanterelles', 'Flaky Sea Salt'],
    subCuisines: [
      {
        name: 'Emilia-Romagna & Northern Italy',
        area: 'Bologna, Parma, Modena',
        description: 'Egg-rich hand-rolled pasta, balsamic vinegar aged in wood batteries, and mountain dairy craftsmanship.',
        signatureDishes: ['Chanterelle Tagliatelle', 'Tortellini in Brodo'],
      },
      {
        name: 'Atlantic & Coastal France',
        area: 'Brittany, Normandy, Loire',
        description: 'Dry-pack shellfish, salted cultured butter, crisp white wines, and wood-fired country boulangeries.',
        signatureDishes: ['Scallop Saffron Beurre Blanc', 'Pain de Campagne'],
      },
      {
        name: 'Nordic Rye & Preservation Craft',
        area: 'Denmark, Sweden, Norway',
        description: 'Dense malted rye breads, lacto-fermented berries, cold-cured fish, and wild foraged herbs.',
        signatureDishes: ['Smørrebrød on Rugbrød', 'Gravlax'],
      },
    ],
    mediaId: 'hero_sourdough',
    mapPosition: { x: 50, y: 27 },
  },
  {
    slug: 'asia',
    name: 'Asia',
    coordinatesLabel: '10° S – 55° N · Monsoon, Mountain & Island Culinary Worlds',
    tagline: 'Temperature-precise Kyoto broths, coastal Kerala spice tempering, wok fire, and fermented soybean mastery.',
    introduction:
      'Asia encompasses dozens of distinct culinary civilizations united only by extraordinary mastery of aromatics, fermentation, rice cultivation, and balance between heat, acidity, salt, and umami.',
    foodHistory:
      'From ancient soybean and rice-koji fermentation across East Asia to maritime spice networks linking southwest India, Sumatra, and coastal China, trade winds carried ginger, cardamom, cinnamon, and noodles across continents.',
    cookingTraditions: [
      'Controlled-temperature umami extraction from dried kelp and mushrooms.',
      'Tempering whole spices (tadka / baghaar) in warm coconut oil or ghee.',
      'Steaming, clay-pot simmering, and seasonal mountain foraging.',
    ],
    commonIngredients: ['Rausu Kombu', 'Green Cardamom', 'Fresh Turmeric', 'Soy & Tamari', 'Basmati & Short-Grain Rice'],
    subCuisines: [
      {
        name: 'Kansai & Kyoto Kaiseki Tradition',
        area: 'Western Japan',
        description: 'Delicate dashi clarity, seasonal matsutake mushrooms, soft water cooking, and understated ceramic presentation.',
        signatureDishes: ['Matsutake Dobin Mushi', 'Ichiban Dashi'],
      },
      {
        name: 'Southwest Indian Malabar Coast',
        area: 'Kerala & Coastal Karnataka',
        description: 'Fresh coconut milk braises, black pepper, green cardamom, curry leaves, and crisp rice hoppers.',
        signatureDishes: ['Appam & Vegetable Stew', 'Cardamom Turmeric Braise'],
      },
      {
        name: 'Sichuan & Cantonese Dualities',
        area: 'Southwest & Southern China',
        description: 'Contrast between bright fermented chili-numbing broths and delicate steamed seafood in ginger-scallion oil.',
        signatureDishes: ['Mapo Tofu', 'Steamed Sea Bass with Ginger'],
      },
    ],
    mediaId: 'kyoto_dashi',
    mapPosition: { x: 74, y: 38 },
  },
  {
    slug: 'north-america',
    name: 'North America',
    coordinatesLabel: '15° N – 65° N · Indigenous Roots & Crossroads',
    tagline: 'Nixtamalized heirloom corn, wild Pacific salmon, maple harvests, and regional heirloom grain revivals.',
    introduction:
      'North American foodways rest on deep Indigenous agricultural foundations—maize, squash, beans, wild rice, cranberries, and pit roasting—layered with centuries of immigrant traditions from Oaxaca to New Orleans and Quebec.',
    foodHistory:
      'Nixtamalization, the ancient Mesoamerican alkaline soaking of dried maize with wood ash or slaked lime, unlocked niacin nutrition and created masa—still the soul of Mexican and Central American tortillas and tamales.',
    cookingTraditions: [
      'Stone-grinding nixtamalized heirloom maize for fresh tortillas and mole bases.',
      'Cedar-plank and open-wood smoking along coastal fisheries.',
      'Regional grain and orchard baking.',
    ],
    commonIngredients: ['Heirloom Corn Masa', 'Dried Guajillo & Ancho Chiles', 'Wild Rice', 'Maple Syrup', 'Coastal Shellfish'],
    subCuisines: [
      {
        name: 'Oaxacan & Central Mexican Kitchens',
        area: 'Southern & Central Mexico',
        description: 'Complex roasted-chile and seed moles, clay comal masa, and wild mountain greens (quelites).',
        signatureDishes: ['Mole Negro', 'Tlayudas'],
      },
      {
        name: 'Louisiana & Gulf Crossroads',
        area: 'Southern United States',
        description: 'Dark-roux gumbos merging French technique, West African okra traditions, and Spanish rice.',
        signatureDishes: ['Okra & File Gumbo', 'Red Beans & Rice'],
      },
    ],
    mediaId: 'hero_sourdough',
    mapPosition: { x: 22, y: 34 },
  },
  {
    slug: 'south-america',
    name: 'South America',
    coordinatesLabel: '12° N – 55° S · Andes, Amazon & Atlantic Coasts',
    tagline: 'High-altitude tubers, bright citrus-cured coastal ceviches, wood-fired asado, and cacao diversity.',
    introduction:
      'Stretching from tropical Amazonian rivers and Andean terraces above 3,500 meters to Patagonian pastures, South American cuisine celebrates extraordinary biodiversity in tubers, peppers, citrus, and seafood.',
    foodHistory:
      'Andean farmers domesticated thousands of potato varieties, quinoa, and oca alongside freeze-dried preservation (chuño), while coastal Peru blended Indigenous ají peppers with Pacific seafood and Japanese-Peruvian Nikkei precision.',
    cookingTraditions: [
      'Bright acid curing of ultra-fresh Pacific fish in leche de tigre.',
      'Slow wood-ember roasting over open iron grates.',
      'Use of aromatic ají amarillo and rocoto chilies.',
    ],
    commonIngredients: ['Ají Amarillo', 'Heirloom Potatoes', 'Quinoa', 'Yuca (Cassava)', 'Key Lime', 'Cacao'],
    subCuisines: [
      {
        name: 'Peruvian Coast & Andes',
        area: 'Lima, Cusco, Arequipa',
        description: 'Vibrant ceviches, creamy ají-spiced stews, and Andean root harvests.',
        signatureDishes: ['Ceviche Clásico', 'Causa Limeña'],
      },
      {
        name: 'Rio de la Plata Fire Traditions',
        area: 'Argentina & Uruguay',
        description: 'Herbaceous chimichurri, slow-embered wood fires, and artisan baked empanadas.',
        signatureDishes: ['Wood-Fired Asado', 'Empanadas Salteñas'],
      },
    ],
    mediaId: 'west_african_jollof',
    mapPosition: { x: 31, y: 68 },
  },
  {
    slug: 'middle-east',
    name: 'Middle East',
    coordinatesLabel: '12° N – 40° N · Fertile Crescent & Iranian Plateau',
    tagline: 'Saffron-scented rice crusts, pomegranate molasses, cultured labneh, and fragrant herb platters.',
    introduction:
      'Across the Levant, Anatolia, the Arabian Peninsula, and Iran, hospitality expresses itself through generosity of fresh herbs, tangy dairy ferments, slow-braised legumes, and aromatic rice dishes.',
    foodHistory:
      'Seated at the historic crossroads of ancient wheat domestication and Silk Road spice caravans, Middle Eastern kitchens perfected the interplay of sourness—sumac, dried lime (loomi), sour orange, and pomegranate—with rich nut and saffron aromatics.',
    cookingTraditions: [
      'Crisping saffron-infused basmati rice into golden tahdig.',
      'Pairing fresh herb bundles with strained yogurt (labneh) and warm hearth flatbreads.',
      'Balancing rich braises with tangy sumac and pomegranate reductions.',
    ],
    commonIngredients: ['Saffron', 'Sumac', 'Pomegranate Molasses', 'Tahini', 'Dried Lime (Loomi)', 'Pistachios'],
    subCuisines: [
      {
        name: 'Persian Plateau Table',
        area: 'Iran',
        description: 'Herb-dense stews (ghormeh sabzi), jeweled saffron rice, and delicate rosewater sweets.',
        signatureDishes: ['Saffron Tahdig', 'Fesenjan'],
      },
      {
        name: 'Levantine Mezze & Hearth',
        area: 'Lebanon, Syria, Jordan, Palestine',
        description: 'Silky chickpea tahini hummus, wood-baked za’atar manakish, and olive-oil braised greens.',
        signatureDishes: ['Mujadara', 'Za’atar Manakish'],
      },
    ],
    mediaId: 'saffron_spices',
    mapPosition: { x: 58, y: 40 },
  },
  {
    slug: 'oceania',
    name: 'Oceania',
    coordinatesLabel: '0° – 47° S · Pacific Islands, Australia & Aotearoa',
    tagline: 'Cold-water shellfish, native botanical spices, earth-oven roasting, and Pacific tropical harvests.',
    introduction:
      'Oceania blends ancient Polynesian and Indigenous Australian foodways—earth ovens, taro, breadfruit, finger lime, and lemon myrtle—with contemporary coastal kitchens shaped by Southeast Asian and Mediterranean influences.',
    foodHistory:
      'Polynesian navigators carried taro, coconut, and breadfruit across vast ocean distances, developing communal underground steam ovens (hāngī and umu) still central to regional gatherings.',
    cookingTraditions: [
      'Cold-water shellfish and line-caught ocean fish dressed simply with citrus and sea herbs.',
      'Infusing native botanicals such as lemon myrtle and mountain pepperberry.',
      'Coconut cream and root-crop baking.',
    ],
    commonIngredients: ['Sea Scallops', 'Finger Lime', 'Lemon Myrtle', 'Taro', 'Macadamia', 'Sea Fennel'],
    subCuisines: [
      {
        name: 'Southern Coast & Island Seafood',
        area: 'Tasmania, South Island NZ',
        description: 'Pristine diver scallops, green-lipped mussels, kelp-cured fish, and cool-climate produce.',
        signatureDishes: ['Pan-Seared Scallops with Sea Herbs', 'Pāua'],
      },
      {
        name: 'Pacific Island Table',
        area: 'Fiji, Samoa, Tonga, Hawaiʻi',
        description: 'Raw reef fish marinated in lime and fresh coconut cream (kokoda / oka), roasted taro, and taro leaf dishes.',
        signatureDishes: ['Kokoda / Oka', 'Palusami'],
      },
    ],
    mediaId: 'scallop_monograph',
    mapPosition: { x: 84, y: 72 },
  },
];
