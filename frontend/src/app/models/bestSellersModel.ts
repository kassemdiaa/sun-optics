export interface BestSellerModel {
  _id: string;
  totalSold: number;
  name: string;
  price: number;
  image?: string;
  description: string;
  stockQuntity: number;
  category: string;
  brand: string;
}