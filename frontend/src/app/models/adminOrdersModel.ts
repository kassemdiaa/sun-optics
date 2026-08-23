export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface OrderItem {
  _id: string;
  product: string; // Product ID
  name: string;
  quantity: number;
  price: number;
}

export interface AdminOrderModel {
  _id: string;
  // Updated from string to a populated user object
  user: {
    _id: string;
    name: string;
    email: string;
  }; 
  shippingAddress: ShippingAddress;
  orderItems: OrderItem[];
  phoneNumber: string;
  paymentMethod: string;
  itemsPrice: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
  isDelivered: boolean;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt?: string;
  updatedAt?: string;
  cancelledAt?: string;
  cancelledBy?: 'User' | 'Admin';
}