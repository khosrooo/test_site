
export interface Dish {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  discount?: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface CartItem extends Dish {
  quantity: number;
}

export interface RecentOrder {
  id: string;
  name: string;
  image: string;
  date: string;
  status?: 'delivered' | 'pending' | 'cancelled';
  totalPrice?: number;
}

export interface Message {
  id: string;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
  avatar?: string;
}

export interface Bill {
  id: string;
  date: string;
  amount: number;
  status: 'paid' | 'unpaid';
}
