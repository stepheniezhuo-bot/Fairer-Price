/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  unit: string;
  unitPrice: string;
  image: string;
  tag?: string;
  category: string;
}

export const FREQUENTLY_PURCHASED: Product[] = [
  {
    id: 'fp1',
    name: 'Farm Fresh Large Eggs',
    brand: 'Farm Fresh',
    price: 4.29,
    unit: '12 count',
    unitPrice: '$0.36/ea',
    image: 'https://images.unsplash.com/photo-1587486914757-54712034e7b7?q=80&w=300&auto=format&fit=crop',
    category: 'Dairy & Eggs',
  },
  {
    id: 'fp2',
    name: 'Whole Wheat Bread',
    brand: 'Store Brand',
    price: 3.49,
    unit: '24 oz',
    unitPrice: '$0.15/oz',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=300&auto=format&fit=crop',
    category: 'Pantry',
  },
  {
    id: 'fp3',
    name: 'Organic Bananas, Bunch',
    brand: 'Nature\'s Best',
    price: 2.19,
    unit: '1 bunch',
    unitPrice: '$0.73/lb',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=300&auto=format&fit=crop',
    category: 'Produce',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Organic Whole Milk, 1 Gallon',
    brand: 'Nature\'s Best',
    price: 5.99,
    unit: '1 gal',
    unitPrice: '$0.05/fl oz',
    image: 'https://images.unsplash.com/photo-1550583724-125581f77833?q=80&w=500&auto=format&fit=crop',
    tag: 'Organic',
    category: 'Dairy & Eggs',
  },
  {
    id: 'p2',
    name: '2% Reduced Fat Milk',
    brand: 'Store Brand',
    price: 3.49,
    unit: '1 gal',
    unitPrice: '$0.03/fl oz',
    image: 'https://images.unsplash.com/photo-1563636619-e910ef2a844b?q=80&w=500&auto=format&fit=crop',
    category: 'Dairy & Eggs',
  },
  {
    id: 'p3',
    name: 'Unsweetened Almond Milk',
    brand: 'Nutty Farms',
    price: 3.99,
    unit: '64 fl oz',
    unitPrice: '$0.06/fl oz',
    image: 'https://images.unsplash.com/photo-1550583724-bca9ee0967f1?q=80&w=500&auto=format&fit=crop',
    tag: 'Out of Stock',
    category: 'Dairy & Eggs',
  },
  {
    id: 'p4',
    name: 'Barista Blend Oat Milk',
    brand: 'Earthly',
    price: 4.99,
    originalPrice: 5.99,
    unit: '32 fl oz',
    unitPrice: '$0.15/fl oz',
    image: 'https://images.unsplash.com/photo-1550583724-125581f77833?q=80&w=500&auto=format&fit=crop',
    tag: 'Sale',
    category: 'Dairy & Eggs',
  },
  {
    id: 'p5',
    name: 'Extra Creamy Oat Milk',
    brand: 'Earthly',
    price: 5.29,
    unit: '64 fl oz',
    unitPrice: '$0.08/fl oz',
    image: 'https://images.unsplash.com/photo-1600718374662-0483d2b9da44?q=80&w=500&auto=format&fit=crop',
    category: 'Dairy & Eggs',
  },
  {
    id: 'p6',
    name: 'Greek Yogurt, Plain',
    brand: 'Farm Fresh',
    price: 4.99,
    unit: '32 oz',
    unitPrice: '$0.16/oz',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=500&auto=format&fit=crop',
    category: 'Dairy & Eggs',
  },
];
