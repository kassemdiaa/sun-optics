import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { OrderModel } from '../models/orderModel';
import { AdminOrderModel } from '../models/adminOrdersModel';

@Injectable({
  providedIn: 'root',
})
export class Orders {
  private apiUrl='https://sun-optics-gey7wlhx1-kassem-diaa.vercel.app/api/orders'
  constructor(private http:HttpClient){}
  getMyOrders(){
    return this.http.get<OrderModel[]>(`${this.apiUrl}/myorders`)
  }
  getOrderById(id:string){
    return this.http.get<OrderModel>(`${this.apiUrl}/${id}`)
  }
  getAllOrders(){
    return this.http.get<AdminOrderModel[]>(this.apiUrl)
  }
  placeOrder(data:any){
    return this.http.post(this.apiUrl,data)
  }
  cancelOrder(id:string){
    return this.http.put(`${this.apiUrl}/${id}/cancel`,{})
  }
  UpdateOrderStatus(id:string,data:any){
    return this.http.put(`${this.apiUrl}/${id}/status`,data)
  }
  deleteOrder(id:string){
    return this.http.delete(`${this.apiUrl}/${id}`)
  }
}
