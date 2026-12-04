import type { MediaAsset } from '../types/editorial';

export const MEDIA_ASSETS: Record<string, MediaAsset> = {
  hero_sourdough: {
    id: 'hero_sourdough',
    basePath: '/src/assets/images/hero_sourdough_table_1796388692426',
    fallbackSrc: '/src/assets/images/hero_sourdough_table_1796388692426.jpg',
    alt: 'A deeply caramelized artisan sourdough boule torn open on stoneware beside cultured Normandy butter, flaky sea salt, and thyme sprigs on an aged walnut table.',
    caption: 'Wild-fermented country loaf served warm with cultured butter and sea salt.',
    credit: 'Meridian Table Studio Archive',
    width: 1440,
    height: 810,
    aspectRatio: '16/9',
  },
  kyoto_dashi: {
    id: 'kyoto_dashi',
    basePath: '/src/assets/images/story_kyoto_dashi_1796388692658',
    fallbackSrc: '/src/assets/images/story_kyoto_dashi_1796388692658.jpg',
    alt: 'Clear golden dashi broth simmering gently in a black ceramic donabe pot with kombu kelp and sliced matsutake mushrooms on a dark cedar counter.',
    caption: 'First-draw Rausu kombu and autumn mushroom infusion in handmade clay.',
    credit: 'Meridian Table Studio Archive',
    width: 1200,
    height: 900,
    aspectRatio: '4/3',
  },
  chanterelle_tagliatelle: {
    id: 'chanterelle_tagliatelle',
    basePath: '/src/assets/images/recipe_handmade_tagliatelle_1796388692589',
    fallbackSrc: '/src/assets/images/recipe_handmade_tagliatelle_1796388692589.jpg',
    alt: 'Fresh handmade egg tagliatelle ribbons twirled in a speckled stoneware bowl with golden chanterelle mushrooms, thyme leaves, and aged Parmigiano shavings.',
    caption: 'Hand-rolled sfoglia tagliatelle folded with roasted woodland chanterelles.',
    credit: 'Meridian Table Studio Archive',
    width: 1200,
    height: 900,
    aspectRatio: '4/3',
  },
  west_african_jollof: {
    id: 'west_african_jollof',
    basePath: '/src/assets/images/recipe_west_african_jollof_1796388692653',
    fallbackSrc: '/src/assets/images/recipe_west_african_jollof_1796388692653.jpg',
    alt: 'Smoky West African jollof rice in a terracotta earthenware bowl topped with charred plum tomatoes, caramelized sweet plantains, and fresh scallions.',
    caption: 'Slow-reduced smoky pepper-tomato base infused into parboiled long-grain rice.',
    credit: 'Meridian Table Studio Archive',
    width: 1200,
    height: 900,
    aspectRatio: '4/3',
  },
  saffron_spices: {
    id: 'saffron_spices',
    basePath: '/src/assets/images/ingredient_saffron_spices_1796388693346',
    fallbackSrc: '/src/assets/images/ingredient_saffron_spices_1796388693346.jpg',
    alt: 'Deep crimson saffron threads resting in a carved stone mortar surrounded by star anise, green cardamom pods, flaky sea salt, and sliced fresh turmeric root on slate.',
    caption: 'Aromatic still life: crimson saffron stigmas, green cardamom, star anise, and fresh turmeric.',
    credit: 'Meridian Table Studio Archive',
    width: 1200,
    height: 900,
    aspectRatio: '4/3',
  },
  scallop_monograph: {
    id: 'scallop_monograph',
    basePath: '/src/assets/images/issue_cover_monograph_1796388694587',
    fallbackSrc: '/src/assets/images/issue_cover_monograph_1796388694587.jpg',
    alt: 'Pan-seared diver sea scallop plated over saffron beurre blanc with coastal sea fennel and trout roe on matte stoneware in soft Parisian bistro light.',
    caption: 'Cover Plate, Issue No. 14: Seared diver scallop in saffron emulsion.',
    credit: 'Meridian Table Studio Archive',
    width: 900,
    height: 1200,
    aspectRatio: '3/4',
  },
};

export function getResponsiveSources(asset: MediaAsset) {
  return {
    avifSrcSet: `${asset.basePath}-480w.avif 480w, ${asset.basePath}-960w.avif 960w, ${asset.basePath}-1440w.avif 1440w`,
    webpSrcSet: `${asset.basePath}-480w.webp 480w, ${asset.basePath}-960w.webp 960w, ${asset.basePath}-1440w.webp 1440w`,
    fallbackSrc: asset.fallbackSrc,
  };
}
