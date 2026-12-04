import type { ChefProfile } from '../types/editorial';

export const CHEFS: ChefProfile[] = [
  {
    id: 'chef-claire-morel',
    slug: 'claire-morel',
    name: 'Claire Morel',
    roleTitle: 'Editorial Baker & Contributing Culinary Writer (Sample Profile)',
    isEditorialSample: true,
    editorialNote:
      'Sample editorial contributor profile created for Meridian Table demonstration content.',
    specialization: 'Wild-fermented sourdough, stone-milled grains, and coastal French shellfish cookery',
    country: 'France',
    regionSlug: 'europe',
    biography:
      'Trained in regional grain research and classic coastal bistro kitchens, Claire oversees Meridian Table’s fermentation and hearth baking dispatches—focusing on accessible home techniques backed by thermal and hydration precision.',
    signatureDishes: [
      'Wild-Fermented Country Hearth Sourdough',
      'Pan-Seared Diver Scallop with Saffron Beurre Blanc',
    ],
    publishedRecipeSlugs: ['wild-fermented-country-sourdough', 'seared-scallop-saffron-beurre-blanc'],
    publishedStorySlugs: ['geography-of-the-hearth-sourdough'],
    monogram: 'CM',
  },
  {
    id: 'chef-kenji-takahashi',
    slug: 'kenji-takahashi',
    name: 'Kenji Takahashi',
    roleTitle: 'Senior Culinary Science Contributor (Sample Profile)',
    isEditorialSample: true,
    editorialNote:
      'Sample editorial contributor profile created for Meridian Table demonstration content.',
    specialization: 'Dashi extraction, Kansai seasonal cookery, and ceramic cookware traditions',
    country: 'Japan',
    regionSlug: 'asia',
    biography:
      'Focusing on the intersection of culinary physics and quiet seasonal craft, Kenji documents how water chemistry, seaweed aging, and earthenware thermal mass transform humble broths into layered meals.',
    signatureDishes: ['Kyoto Donabe Matsutake & Rausu Kombu Dashi'],
    publishedRecipeSlugs: ['kyoto-matsutake-kombu-dashi'],
    publishedStorySlugs: ['quiet-chemistry-of-kombu-dashi'],
    monogram: 'KT',
  },
  {
    id: 'chef-adebayo-mensah',
    slug: 'tunde-mensah',
    name: 'Tunde Mensah',
    roleTitle: 'Regional Food Historian & Test Cook (Sample Profile)',
    isEditorialSample: true,
    editorialNote:
      'Sample editorial contributor profile created for Meridian Table demonstration content.',
    specialization: 'West African rice traditions, chili-tomato reductions, and diaspora pantry craft',
    country: 'Nigeria / Ghana Heritage',
    regionSlug: 'africa',
    biography:
      'Tunde writes about West African agrarian staples, market spice blends, and open-fire cooking methods, testing heritage techniques for contemporary home kitchens without sacrificing depth or smoke.',
    signatureDishes: ['Smoky Fire-Reduced West African Jollof'],
    publishedRecipeSlugs: ['smoky-west-african-party-jollof'],
    publishedStorySlugs: ['smoke-tomatoes-and-west-african-rice'],
    monogram: 'TM',
  },
  {
    id: 'chef-lorenzo-ferri',
    slug: 'lorenzo-ferri',
    name: 'Lorenzo Ferri',
    roleTitle: 'Italian Pasta & Woodland Foraging Editor (Sample Profile)',
    isEditorialSample: true,
    editorialNote:
      'Sample editorial contributor profile created for Meridian Table demonstration content.',
    specialization: 'Handmade Emilia-Romagna sfoglia, aged dairy, and alpine mushroom cookery',
    country: 'Italy',
    regionSlug: 'europe',
    biography:
      'Raised around small-scale wooden-board pasta traditions in northern Italy, Lorenzo researches regional flours, poultry egg ratios, and forest fungi pairings for Meridian Table.',
    signatureDishes: ['Handmade Chanterelle & Thyme Egg Tagliatelle'],
    publishedRecipeSlugs: ['chanterelle-egg-tagliatelle'],
    publishedStorySlugs: ['emilia-romagna-wooden-board-craft'],
    monogram: 'LF',
  },
  {
    id: 'chef-ananya-nair',
    slug: 'ananya-nair',
    name: 'Ananya Nair',
    roleTitle: 'Spice & Botanical Pantry Contributor (Sample Profile)',
    isEditorialSample: true,
    editorialNote:
      'Sample editorial contributor profile created for Meridian Table demonstration content.',
    specialization: 'South Indian coastal spice tempering, fresh rhizomes, and plant-forward braises',
    country: 'India',
    regionSlug: 'asia',
    biography:
      'Ananya curates Meridian Table’s Ingredient Encyclopedia entries on whole spices and fresh roots, detailing harvest provenance, essential-oil extraction, and sustainable storage.',
    signatureDishes: ['Kerala Green Cardamom & Fresh Turmeric Braised Cauliflower'],
    publishedRecipeSlugs: ['cardamom-turmeric-golden-braise'],
    publishedStorySlugs: ['saffron-and-spice-routes'],
    monogram: 'AN',
  },
];
