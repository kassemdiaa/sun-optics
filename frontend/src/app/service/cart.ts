import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CartModel } from '../models/cartModel';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl='https://sun-optics-gey7wlhx1-kassem-diaa.vercel.app/api/cart'
  constructor(private http:HttpClient){}
  showMyCart(){
    return this.http.get<CartModel>(this.apiUrl)
  }
  getCartByUserId(id:string){
    return this.http.get<CartModel>(`${this.apiUrl}/user/${id}`)
  }
  addProductToCart(data : any){
    return this.http.post(this.apiUrl,data)
  }
  incrementCartProduct(id:string){
    return this.http.put(`${this.apiUrl}/${id}/increment`,{})
  }
  decrementCartProduct(id:string){
    return this.http.put(`${this.apiUrl}/${id}/decrement`,{})
  }
  deleteProductFromCart(id:string){
    return this.http.delete(`${this.apiUrl}/${id}`)
  }
  clearMyCart(){
    return this.http.delete(this.apiUrl)
  }

}
