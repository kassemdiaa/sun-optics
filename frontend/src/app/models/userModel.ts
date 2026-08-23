export interface UserModel {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  address?: {
    street?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  phoneNumber?: string;
  isBlocked: boolean;
  createdAt?: string;
  updatedAt?: string;
}
