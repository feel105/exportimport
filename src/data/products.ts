import { Product, ProductCategory_Meta } from '@/types/product'

export const productCategories: ProductCategory_Meta[] = [
  { id: 'whole-spices', icon: 'Leaf' },
  { id: 'spice-powders', icon: 'Wind' },
  { id: 'seeds', icon: 'Sprout' },
  { id: 'nuts-other', icon: 'Package' },
]

export const products: Product[] = [
  // Whole Spices
  {
    id: 'cumin-seeds',
    slug: 'cumin-seeds',
    category: 'whole-spices',
    images: [
      '/product/spices/cumin/cumin.JPG',
      '/product/spices/cumin/1.jpg',
      '/product/spices/cumin/2.jpg',
    ],
    available: true,
    tags: ['spice', 'whole', 'export-ready'],
  },
  {
    id: 'coriander-seeds',
    slug: 'coriander-seeds',
    category: 'whole-spices',
    images: [
      '/product/spices/coriander/coriander_seed.png',
      '/product/spices/coriander/1.jpg',
      '/product/spices/coriander/2.jpg',
    ],
    available: true,
    tags: ['spice', 'whole'],
  },
  {
    id: 'turmeric-finger',
    slug: 'turmeric-finger',
    category: 'whole-spices',
    images: [
      '/product/spices/turmeric/real1.JPG',
      '/product/spices/turmeric/real2.JPG',
      '/product/spices/turmeric/1.jpg',
    ],
    available: true,
    tags: ['spice', 'whole', 'high-curcumin'],
  },
  {
    id: 'black-pepper',
    slug: 'black-pepper',
    category: 'whole-spices',
    images: [
      '/product/spices/blackpepper/blakcpapper.JPG',
      '/product/spices/blackpepper/1.jpg',
      '/product/spices/blackpepper/2.jpg',
    ],
    available: true,
    tags: ['spice', 'whole'],
  },
  {
    id: 'cardamom',
    slug: 'cardamom',
    category: 'whole-spices',
    images: [
      '/product/spices/cardamom/1.jpg',
      '/product/spices/cardamom/2.jpg',
      '/product/spices/cardamom/3.jpg',
    ],
    available: true,
    tags: ['spice', 'whole', 'export-ready'],
  },
  {
    id: 'red-chilli',
    slug: 'red-chilli',
    category: 'whole-spices',
    images: [
      '/product/spices/chilli/1.jpg',
      '/product/spices/chilli/3.jpg',
      '/product/spices/chilli/4.jpg',
    ],
    available: true,
    tags: ['spice', 'whole', 'export-ready'],
  },
  {
    id: 'fennel-seeds',
    slug: 'fennel-seeds',
    category: 'whole-spices',
    images: [
      '/product/spices/seeds/fennel1.png',
      '/product/spices/seeds/fennel2.jpeg',
      '/product/spices/seeds/seed.png',
    ],
    available: true,
    tags: ['spice', 'whole'],
  },
  {
    id: 'fenugreek-seeds',
    slug: 'fenugreek-seeds',
    category: 'whole-spices',
    images: [
      '/product/spices/seeds/fenugreek1.png',
      '/product/spices/seeds/Fenugreek2.jpeg',
      '/product/spices/seeds/Fenugreek3.jpeg',
    ],
    available: true,
    tags: ['spice', 'whole'],
  },
  {
    id: 'mustard-seeds',
    slug: 'mustard-seeds',
    category: 'whole-spices',
    images: [
      '/product/spices/seeds/Mustard1.jpeg',
      '/product/spices/seeds/Mustard2.jpeg',
      '/product/spices/seeds/Mustard3.jpg',
    ],
    available: true,
    tags: ['spice', 'whole'],
  },
  // Spice Powders
  {
    id: 'moringa-leaf-powder',
    slug: 'moringa-leaf-powder',
    category: 'spice-powders',
    images: [
      '/product/spices/moringa/moringa powder.png',
      '/product/spices/moringa/1.jpg',
      '/product/spices/moringa/2.jpg',
    ],
    available: true,
    tags: ['moringa', 'powder', 'superfood', 'organic', 'export-ready'],
  },
  {
    id: 'turmeric-powder',
    slug: 'turmeric-powder',
    category: 'spice-powders',
    images: [
      '/product/spices/turmeric/3.jpg',
      '/product/spices/turmeric/3.png',
      '/product/spices/turmeric/turmeci.png',
    ],
    available: true,
    tags: ['powder', 'spice'],
  },
  {
    id: 'red-chilli-powder',
    slug: 'red-chilli-powder',
    category: 'spice-powders',
    images: [
      '/product/spices/chilli/2.jpg',
      '/product/spices/chilli/3.jpg',
      '/product/spices/chilli/chilli_fleks.jpeg',
    ],
    available: true,
    tags: ['powder', 'spice'],
  },
  {
    id: 'coriander-powder',
    slug: 'coriander-powder',
    category: 'spice-powders',
    images: [
      '/product/spices/coriander/1.png',
      '/product/spices/coriander/2.png',
      '/product/spices/coriander/3.jpg',
    ],
    available: true,
    tags: ['powder', 'spice'],
  },
  {
    id: 'ginger-powder',
    slug: 'ginger-powder',
    category: 'spice-powders',
    images: [
      '/product/spices/all/old/ginger_powder.png',
      '/product/spices/ginger/1.png',
      '/product/spices/ginger/2.png',
    ],
    available: true,
    tags: ['powder', 'spice'],
  },
  {
    id: 'garlic-powder',
    slug: 'garlic-powder',
    category: 'spice-powders',
    images: [
      '/product/spices/all/old/garlic_powder.jpeg',
      '/product/spices/all/old/garlic_pow.jpeg',
      '/product/spices/all/old/garlic.jpeg',
    ],
    available: true,
    tags: ['powder', 'spice'],
  },
  {
    id: 'onion-powder',
    slug: 'onion-powder',
    category: 'spice-powders',
    images: [
      '/product/spices/all/old/onion_powder.jpeg',
      '/product/spices/all/old/onionpowder.jpeg',
      '/product/spices/all/old/onion.jpeg',
    ],
    available: true,
    tags: ['powder', 'spice'],
  },

  // Seeds
  {
    id: 'sesame-seeds',
    slug: 'sesame-seeds',
    category: 'seeds',
    images: [
      '/product/spices/sesame/sesame_Natural.jpg',
      '/product/spices/seeds/Sesame1.jpeg',
      '/product/spices/seeds/Sesame2.jpeg',
    ],
    available: true,
    tags: ['seed', 'export-ready'],
  },
  {
    id: 'flax-seeds',
    slug: 'flax-seeds',
    category: 'seeds',
    images: [
      '/product/spices/seeds/seed.png',
      '/product/spices/seeds/seeds.png',
      '/product/spices/seeds/seed-removebg-preview.png',
    ],
    available: true,
    tags: ['seed', 'health'],
  },
  {
    id: 'chia-seeds',
    slug: 'chia-seeds',
    category: 'seeds',
    images: [
      '/product/spices/seeds/Asaliya1.jpeg',
      '/product/spices/seeds/Asaliya2.jpeg',
      '/product/spices/seeds/Asaliya3.jpeg',
    ],
    available: true,
    tags: ['seed', 'health'],
  },
  {
    id: 'basil-seeds',
    slug: 'basil-seeds',
    category: 'seeds',
    images: [
      '/product/spices/seeds/Basil1.jpeg',
      '/product/spices/seeds/Basil2.jpeg',
      '/product/spices/seeds/Basil3.jpeg',
    ],
    available: true,
    tags: ['seed'],
  },
  {
    id: 'kalonji-seeds',
    slug: 'kalonji-seeds',
    category: 'seeds',
    images: [
      '/product/spices/seeds/Kalonji1.jpeg',
      '/product/spices/seeds/Kalonji2.jpeg',
      '/product/spices/seeds/Kalonji3.jpeg',
    ],
    available: true,
    tags: ['seed'],
  },
  {
    id: 'quinoa',
    slug: 'quinoa',
    category: 'seeds',
    images: [
      '/product/spices/seeds/quinoa1.jpeg',
      '/product/spices/seeds/quinoa2.jpeg',
      '/product/spices/seeds/quinoa3.jpeg',
    ],
    available: true,
    tags: ['seed', 'health', 'grain'],
  },

  // Nuts & Other
  {
    id: 'nuts',
    slug: 'nuts',
    category: 'nuts-other',
    images: ['/home/slides/nuts.jpg', '/home/slides/nuts1.jpg', '/home/slides/agr1.jpg'],
    available: true,
    tags: ['nuts'],
  },
  {
    id: 'agricultural-commodities',
    slug: 'agricultural-commodities',
    category: 'nuts-other',
    images: ['/home/slides/agr1.jpg', '/home/slides/all.jpg', '/home/slides/herbs.jpg'],
    available: true,
    tags: ['agricultural'],
  },
]

export function getProductsByCategory(category: string) {
  return products.filter((p) => p.category === category)
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug)
}
