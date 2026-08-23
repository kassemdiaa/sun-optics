export interface ProductModel{
    _id:string;
    name:string;
    description:string;
    price:number;
    stockQuntity:number;
    image?:string;
    category:string;
    brand:string;
    __v:number;
}

export interface ProductsResponseModel {
    products: ProductModel[];
    page: number;
    pages: number;
    totalProducts: number;
}