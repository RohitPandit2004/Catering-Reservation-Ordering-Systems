export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
  aiHint: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Delivered' | 'In Progress' | 'Cancelled';
  total: number;
  customerName: string;
}

export interface Product {
    id: string;
    name:string;
    category: string;
    price: number;
    stock: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
