import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductModel, ProductsResponseModel } from '../models/productModel';

@Injectable({
  providedIn: 'root',
})
export class Products {
  private apiUrl='https://sun-optics-gey7wlhx1-kassem-diaa.vercel.app/api/products'
  constructor(private http:HttpClient){}
  getAllProducts(category?: string, search?: string) {
    let url = this.apiUrl;
    const queryParams: string[] = [];
    if (category) {
      queryParams.push(`category=${encodeURIComponent(category)}`);
    }
    if (search) {
      queryParams.push(`search=${encodeURIComponent(search)}`);
    }
    if (queryParams.length > 0) {
      url += `?${queryParams.join('&')}`;
    }
    return this.http.get<ProductsResponseModel>(url);
  }
  getProductById(id:string){
    return this.http.get<ProductModel>(`${this.apiUrl}/${id}`)
  }
  addProduct(data : any){
    return this.http.post(this.apiUrl,data)
  }
  updateProduct(data : any, id: string){
    return this.http.put(`${this.apiUrl}/${id}`,data)
  }
  deleteProduct(id:string){
    return this.http.delete(`${this.apiUrl}/${id}`)
  }
}
