export interface CartProduct {
  _id: string;
  name: string;
  price: number;
  stockQuntity: number;
  image?: string;
  brand: string;
}

export interface CartItem {
  _id: string;
  product: CartProduct;
  quantity: number;
}

export interface CartModel {
  _id: string;
  user: string;
  items: CartItem[];
  subtotal: number;
  taxRate?: number;
  taxPrice?: number;
  shippingPrice?: number;
  totalPrice: number;
  createdAt?: string;
  updatedAt?: string;
}