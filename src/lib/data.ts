
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  aiHint: string;
}

export const products: Product[] = [
  {
    id: 'prod-001',
    name: 'Acoustic Guitar',
    description: 'Classic dreadnought acoustic guitar with a rich, warm tone.',
    price: 299.99,
    image: '/images/guitar.jpg',
    category: 'Music',
    aiHint: 'acoustic guitar',
  },
  {
    id: 'prod-002',
    name: 'Wireless Headphones',
    description: 'Noise-cancelling over-ear headphones with 30-hour battery life.',
    price: 199.99,
    image: '/images/headphone.jpg',
    category: 'Electronics',
    aiHint: 'headphones',
  },
  {
    id: 'prod-003',
    name: 'Modern Bookshelf',
    description: 'Minimalist 5-tier bookshelf, perfect for any living space.',
    price: 149.5,
    image: '/images/bookshelve.jpg',
    category: 'Home',
    aiHint: 'bookshelf furniture',
  },
  {
    id: 'prod-004',
    name: 'Electric Keyboard',
    description: '61-key portable electronic keyboard with built-in speakers.',
    price: 249.0,
    image: '/images/keybord.jpg',
    category: 'Music',
    aiHint: 'electric piano',
  },
  {
    id: 'prod-005',
    name: 'Smartwatch',
    description: 'Fitness tracking smartwatch with heart rate monitor and GPS.',
    price: 229.99,
    image: '/images/watch.jpg',
    category: 'Electronics',
    aiHint: 'smartwatch',
  },
  {
    id: 'prod-006',
    name: 'Ergonomic Office Chair',
    description: 'High-back mesh office chair with lumbar support.',
    price: 350.0,
    image: '/images/chair.jpg',
    category: 'Home',
    aiHint: 'office chair',
  },
  {
    id: 'prod-007',
    name: 'Drum Kit',
    description: 'Full 5-piece drum set with cymbals and hardware.',
    price: 799.99,
    image: '/images/drum.jpg',
    category: 'Music',
    aiHint: 'drum kit',
  },
  {
    id: 'prod-008',
    name: '4K Monitor',
    description: '27-inch 4K UHD monitor with HDR support.',
    price: 450.0,
    image: '/images/monitor.jpg',
    category: 'Electronics',
    aiHint: 'computer monitor',
  },
  {
    id: 'prod-009',
    name: 'Standing Desk',
    description: 'Adjustable height electric standing desk for home or office.',
    price: 399.0,
    image: '/images/desk.jpg',
    category: 'Home',
    aiHint: 'standing desk',
  },
   {
    id: 'prod-010',
    name: 'Studio Microphone',
    description: 'USB condenser microphone for recording and streaming.',
    price: 120.0,
    image: '/images/mic.jpg',
    category: 'Music',
    aiHint: 'studio microphone'
  },
  {
    id: 'prod-011',
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical gaming keyboard with custom switches.',
    price: 160.0,
    image: '/images/mech-keyb.jpg',
    category: 'Electronics',
    aiHint: 'mechanical keyboard'
  },
  {
    id: 'prod-012',
    name: 'L-Shaped Sofa',
    description: 'Modern sectional sofa with chaise lounge.',
    price: 950.0,
    image: '/images/sofa.jpg',
    category: 'Home',
    aiHint: 'sofa furniture'
  }
];
