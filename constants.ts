import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  { id: 1, label: 'Grocery', icon: '🛒' },
  { id: 2, label: 'Fashion', icon: '👕' },
  { id: 3, label: 'Mobiles', icon: '📱' },
  { id: 4, label: 'Electronics', icon: '💻' },
  { id: 5, label: 'Home', icon: '🏠' },
  { id: 6, label: 'Beauty', icon: '💄' },
  { id: 7, label: 'Appliances', icon: '📺' },
  { id: 8, label: 'Toys', icon: '🧸' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "LuvLap Baby Diapers XL",
    price: 599,
    originalPrice: 999,
    discount: 40,
    category: "Grocery",
    image: "https://picsum.photos/300/300?random=1",
    rating: 4.5,
    reviews: 1240
  },
  {
    id: 2,
    name: "Ergonomic Office Recliner",
    price: 12999,
    originalPrice: 18999,
    discount: 31,
    category: "Home",
    image: "https://picsum.photos/300/300?random=2",
    rating: 4.8,
    reviews: 85
  },
  {
    id: 3,
    name: "Wireless Noise Cancelling Headphones",
    price: 2499,
    originalPrice: 4999,
    discount: 50,
    category: "Electronics",
    image: "https://picsum.photos/300/300?random=3",
    rating: 4.2,
    reviews: 3400
  },
  {
    id: 4,
    name: "Cotton T-Shirt - Urban Vibe",
    price: 499,
    originalPrice: 999,
    discount: 50,
    category: "Fashion",
    image: "https://picsum.photos/300/300?random=4",
    rating: 4.0,
    reviews: 200
  },
  {
    id: 5,
    name: "Smart Watch Series 5",
    price: 3999,
    originalPrice: 7999,
    discount: 50,
    category: "Gadgets",
    image: "https://picsum.photos/300/300?random=5",
    rating: 4.6,
    reviews: 890
  },
  {
    id: 6,
    name: "Organic Green Tea",
    price: 250,
    originalPrice: 350,
    discount: 28,
    category: "Grocery",
    image: "https://picsum.photos/300/300?random=6",
    rating: 4.7,
    reviews: 150
  }
];

export const USER_NAME = "ADITYA";