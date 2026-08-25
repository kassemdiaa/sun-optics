import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StatisticsModel } from '../models/statisticsModel';
import { BestSellerModel } from '../models/bestSellersModel';
import { UserModel } from '../models/userModel';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private apiUrl='https://sun-optics-gey7wlhx1-kassem-diaa.vercel.app/api/admin'
  constructor(private http:HttpClient){}
  getStatistics(){
    return this.http.get<StatisticsModel>(`${this.apiUrl}/statistics`)
  }
  getBestSellers(){
    return this.http.get<BestSellerModel[]>(`${this.apiUrl}/bestsellers`)
  }
  blockUser(id : string){
    return this.http.put(`${this.apiUrl}/users/${id}/block`,{})
  }
  unblockUser(id : string){
    return this.http.put(`${this.apiUrl}/users/${id}/unblock`,{})
  }
  upgradeUser(id : string){
    return this.http.put(`${this.apiUrl}/users/${id}/upgrade`,{})
  }
  downgradeUser(id : string){
    return this.http.put(`${this.apiUrl}/users/${id}/downgrade`,{})
  }
  getAllUsers(){
    return this.http.get<UserModel[]>(`${this.apiUrl}/users`)
  }
  getSettings(){
    return this.http.get<{ _id?: string; taxRate: number; shippingPrice: number }>(`${this.apiUrl}/settings`)
  }
  updateSettings(data: { taxRate: number; shippingPrice: number }){
    return this.http.put<{ message: string; settings: { taxRate: number; shippingPrice: number } }>(`${this.apiUrl}/settings`, data)
  }
}
