export interface ReviewModel {
  _id?: string;
  user: {
    _id: string;
    name: string;
    email: string;
  };
  comment: string;
  isAccepted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}