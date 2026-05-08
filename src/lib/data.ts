
import type { MenuItem, Order, Product } from './types';

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Royal Wedding Feast',
    description: 'A grand feast with a variety of traditional dishes, perfect for a royal wedding.',
    price: 15000,
    image: 'https://i.postimg.cc/9QkP9xJW/indian-cuisine-table-setting-dinner-traditional-dishes-decor-371924027.webp',
    tags: ['Wedding', 'Grand'],
    aiHint: 'indian wedding food',
  },
  {
    id: '2',
    name: 'Corporate Lunch Box',
    description: 'A balanced and delicious meal for corporate meetings and events.',
    price: 5000,
    image: 'https://i.postimg.cc/1zPFwLD1/business-lunch-eco-plastic-container-600nw-1901641048.webp',
    tags: ['Corporate', 'Lunch'],
    aiHint: 'indian lunch thali',
  },
  {
    id: '3',
    name: 'Festival Platter',
    description: 'A collection of festive sweets and savories to celebrate special occasions.',
    price: 7500,
    image: 'https://i.postimg.cc/SRZdvm79/food-Rasotsav-1.png',
    tags: ['Festival', 'Sweets'],
    aiHint: 'indian festival sweets',
  },
  {
    id: '4',
    name: 'South Indian Breakfast',
    description: 'A light and healthy breakfast spread featuring classic South Indian dishes.',
    price: 3000,
    image: 'https://i.postimg.cc/sxsQPGMc/best-south-indian-food-wedding-breakfast.webp',
    tags: ['Breakfast', 'Healthy'],
    aiHint: 'south indian breakfast',
  },
  {
    id: '5',
    name: 'Punjabi Dhaba Special',
    description: 'Hearty and rustic flavors from the dhabas of Punjab. Perfect for a lively party.',
    price: 9000,
    image: 'https://i.postimg.cc/9Fv2v5p3/untitled-1-19-2-sixteen-nine.webp',
    tags: ['Party', 'Spicy'],
    aiHint: 'punjabi food',
  },
  {
    id: '6',
    name: 'Mughlai Shahi Dastarkhwan',
    description: 'A royal dining experience with rich and aromatic Mughlai delicacies.',
    price: 12000,
    image: 'https://i.postimg.cc/bYnfkFP3/Shahi-Paneer-Recipe-Mughlai-Style-1-jpg.webp',
    tags: ['Dinner', 'Royal'],
    aiHint: 'mughlai food',
  },
  {
    id: '7',
    name: 'North Indian Thali',
    description: 'A classic thali with a variety of rich and flavorful North Indian dishes.',
    price: 8500,
    image: 'https://i.postimg.cc/sgGB4xGW/5fa0387bec0d8e30ee455776-1604335739366.jpg',
    tags: ['Thali', 'North Indian'],
    aiHint: 'north indian thali',
  },
  {
    id: '8',
    name: 'Gujarati Thali',
    description: 'A delightful assortment of sweet, spicy, and savory Gujarati dishes.',
    price: 8000,
    image: 'https://i.postimg.cc/pXbXMCmm/Gujarati-Thali.jpg',
    tags: ['Thali', 'Gujarati'],
    aiHint: 'gujarati thali',
  }
];


export const orders: Order[] = [
  { id: "ORD001", date: "2023-10-26", status: "Delivered", total: 15000, customerName: "Rohan Sharma" },
  { id: "ORD002", date: "2023-11-15", status: "In Progress", total: 5000, customerName: "Priya Singh" },
  { id: "ORD003", date: "2023-09-01", status: "Delivered", total: 7500, customerName: "Amit Patel" },
  { id: "ORD004", date: "2023-08-10", status: "Cancelled", total: 3000, customerName: "Sunita Gupta" },
  { id: "ORD005", date: "2024-01-20", status: "Delivered", total: 9000, customerName: "Vikram Rathod" },
  { id: "ORD006", date: "2024-02-10", status: "In Progress", total: 12000, customerName: "Neha Desai" },
  { id: "ORD007", date: "2024-03-05", status: "Delivered", total: 8500, customerName: "Karan Malhotra" },
];

export const userOrders: Order[] = [
  {
    id: "ORD001",
    date: "2023-10-26",
    status: "Delivered",
    total: 15000,
    customerName: "Rohan Sharma"
  },
  {
    id: "ORD002",
    date: "2023-11-15",
    status: "In Progress",
    total: 5000,
    customerName: "Priya Singh"
  },
  {
    id: "ORD003",
    date: "2023-09-01",
    status: "Delivered",
    total: 7500,
    customerName: "Amit Patel"
  },
  {
    id: "ORD004",
    date: "2023-08-10",
    status: "Cancelled",
    total: 3000,
    customerName: "Sunita Gupta"
  },
   {
    id: "ORD005",
    date: "2024-01-20",
    status: "Delivered",
    total: 9000,
    customerName: "Vikram Rathod"
  },
];

const mockProducts: Product[] = [
  { id: 'PROD001', name: 'Royal Wedding Feast', category: 'Wedding', price: 15000, stock: 10 },
  { id: 'PROD002', name: 'Corporate Lunch Box', category: 'Corporate', price: 5000, stock: 50 },
  { id: 'PROD003', name: 'Festival Platter', category: 'Festival', price: 7500, stock: 30 },
  { id: 'PROD004', name: 'South Indian Breakfast', category: 'Breakfast', price: 3000, stock: 25 },
  { id: 'PROD005', name: 'Punjabi Dhaba Special', category: 'Party', price: 9000, stock: 15 },
  { id: 'PROD006', name: 'Mughlai Shahi Dastarkhwan', category: 'Dinner', price: 12000, stock: 12 },
];

// This is a placeholder for a real database call.
export async function getProducts(): Promise<Product[]> {
  // In a real app, you would fetch this from Firestore.
  // For now, we'll return the mock data.
  // Example:
  // const productsCol = collection(db, 'products');
  // const productSnapshot = await getDocs(productsCol);
  // const productList = productSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
  // return productList;
  
  return Promise.resolve(mockProducts);
}
