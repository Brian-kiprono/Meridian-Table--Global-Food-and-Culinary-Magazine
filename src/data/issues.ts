import type { MagazineIssue } from '../types/editorial';

export const ISSUES: MagazineIssue[] = [
  {
    issueNumber: 14,
    slug: 'issue-14-winter-hearth',
    title: 'Issue No. 14 — Winter Hearth & Living Craft',
    theme: 'Fermentation, Wood Fire, and Coastal Precision',
    publicationDate: 'Winter 2026',
    seasonLabel: 'Vol. IV · No. 14',
    editorialIntro:
      'Our winter monograph investigates patience in the kitchen: forty-hour sourdough retards, slow-reduced West African tomato bases, temperature-monitored Kyoto broths, and a single-pan coastal scallop seared in saffron butter.',
    coverMediaId: 'scallop_monograph',
    featuredStorySlugs: [
      'geography-of-the-hearth-sourdough',
      'quiet-chemistry-of-kombu-dashi',
      'smoke-tomatoes-and-west-african-rice',
      'emilia-romagna-wooden-board-craft',
    ],
    featuredRecipeSlugs: [
      'wild-fermented-country-sourdough',
      'chanterelle-egg-tagliatelle',
      'smoky-west-african-party-jollof',
      'kyoto-matsutake-kombu-dashi',
      'seared-scallop-saffron-beurre-blanc',
    ],
  },
  {
    issueNumber: 13,
    slug: 'issue-13-spice-and-roots',
    title: 'Issue No. 13 — The Spice & Rhizome Almanac',
    theme: 'Whole Spices, Essential Oils, and Maritime Trade',
    publicationDate: 'Autumn 2026',
    seasonLabel: 'Vol. IV · No. 13',
    editorialIntro:
      'From crimson saffron stigmas to fresh turmeric root and bruised green cardamom, Issue 13 studies how fat-soluble and water-soluble aromatics transform regional cooking across Asia and the Middle East.',
    coverMediaId: 'saffron_spices',
    featuredStorySlugs: ['saffron-and-spice-routes'],
    featuredRecipeSlugs: ['cardamom-turmeric-golden-braise', 'seared-scallop-saffron-beurre-blanc'],
  },
  {
    issueNumber: 12,
    slug: 'issue-12-grain-and-soil',
    title: 'Issue No. 12 — Grain, Soil & Handcraft',
    theme: 'Heritage Cereals, Stone Milling, and Pasta Boards',
    publicationDate: 'Summer 2026',
    seasonLabel: 'Vol. III · No. 12',
    editorialIntro:
      'An inquiry into how soil mineral balance, stone milling temperature, and unsealed hardwood rolling surfaces leave an unmistakable signature on bread and fresh pasta.',
    coverMediaId: 'chanterelle_tagliatelle',
    featuredStorySlugs: ['geography-of-the-hearth-sourdough', 'emilia-romagna-wooden-board-craft'],
    featuredRecipeSlugs: ['wild-fermented-country-sourdough', 'chanterelle-egg-tagliatelle'],
  },
];
