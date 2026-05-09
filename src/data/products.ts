export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
  available: boolean;
  featured: boolean;
  rating: number;
  reviews: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: 'pending' | 'preparing' | 'on_the_way' | 'delivered';
  paymentMethod: string;
  address: string;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}

export const categories = [
  'Todos',
  'Bebidas',
  'Snacks',
  'Lácteos',
  'Carnes',
  'Frutas y Verduras',
  'Panadería',
  'Limpieza',
  'Otros',
];

export const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Coca-Cola 600ml',
    price: 18.00,
    description: 'Refresco Coca-Cola original 600ml bien fría',
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop',
    category: 'Bebidas',
    stock: 50,
    available: true,
    featured: true,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: '2',
    name: 'Agua Natural 1L',
    price: 12.00,
    description: 'Agua purificada natural 1 litro',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=400&fit=crop',
    category: 'Bebidas',
    stock: 100,
    available: true,
    featured: false,
    rating: 4.5,
    reviews: 89,
  },
  {
    id: '3',
    name: 'Papas Sabritas',
    price: 22.00,
    description: 'Papas fritas Sabritas clásicas paquete grande',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop',
    category: 'Snacks',
    stock: 30,
    available: true,
    featured: true,
    rating: 4.6,
    reviews: 67,
  },
  {
    id: '4',
    name: 'Leche Entera 1L',
    price: 28.00,
    description: 'Leche entera pasteurizada 1 litro',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop',
    category: 'Lácteos',
    stock: 20,
    available: true,
    featured: false,
    rating: 4.4,
    reviews: 45,
  },
  {
    id: '5',
    name: 'Pan de Caja Blanco',
    price: 42.00,
    description: 'Pan de caja blanco rebanado fresco',
    image: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=400&h=400&fit=crop',
    category: 'Panadería',
    stock: 15,
    available: true,
    featured: false,
    rating: 4.3,
    reviews: 38,
  },
  {
    id: '6',
    name: 'Doritos Nacho',
    price: 25.00,
    description: 'Doritos sabor nacho paquete grande',
    image: 'https://images.unsplash.com/photo-1600952841320-db92ec4047ca?w=400&h=400&fit=crop',
    category: 'Snacks',
    stock: 40,
    available: true,
    featured: true,
    rating: 4.7,
    reviews: 92,
  },
  {
    id: '7',
    name: 'Manzana Roja (kg)',
    price: 35.00,
    description: 'Manzana roja fresca por kilogramo',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop',
    category: 'Frutas y Verduras',
    stock: 25,
    available: true,
    featured: false,
    rating: 4.5,
    reviews: 51,
  },
  {
    id: '8',
    name: 'Pechuga de Pollo (kg)',
    price: 89.00,
    description: 'Pechuga de pollo fresca por kilogramo',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82571?w=400&h=400&fit=crop',
    category: 'Carnes',
    stock: 10,
    available: true,
    featured: true,
    rating: 4.6,
    reviews: 73,
  },
  {
    id: '9',
    name: 'Detergente Líquido 1L',
    price: 45.00,
    description: 'Detergente líquido multiusos 1 litro',
    image: 'https://images.unsplash.com/photo-1585441695325-21557ef66fc1?w=400&h=400&fit=crop',
    category: 'Limpieza',
    stock: 18,
    available: true,
    featured: false,
    rating: 4.2,
    reviews: 29,
  },
  {
    id: '10',
    name: 'Yogurt Natural 1kg',
    price: 32.00,
    description: 'Yogurt natural cremoso 1 kilogramo',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop',
    category: 'Lácteos',
    stock: 12,
    available: true,
    featured: false,
    rating: 4.4,
    reviews: 41,
  },
  {
    id: '11',
    name: 'Jugo de Naranja 1L',
    price: 24.00,
    description: 'Jugo de naranja natural 1 litro',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop',
    category: 'Bebidas',
    stock: 35,
    available: true,
    featured: true,
    rating: 4.7,
    reviews: 88,
  },
  {
    id: '12',
    name: 'Plátano (kg)',
    price: 18.00,
    description: 'Plátano tabasco fresco por kilogramo',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop',
    category: 'Frutas y Verduras',
    stock: 0,
    available: false,
    featured: false,
    rating: 4.3,
    reviews: 34,
  },
];
