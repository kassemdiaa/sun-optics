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

export interface OrderModel {
  _id: string;
  user: string; // User ID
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