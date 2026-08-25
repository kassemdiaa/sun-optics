import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CategoryModel } from '../models/categoryModel';

@Injectable({
  providedIn: 'root',
})
export class Category {
  private apiUrl='https://sun-optics-gey7wlhx1-kassem-diaa.vercel.app/api/categories'
  constructor(private http:HttpClient){}
  getCategories(){
    return this.http.get<CategoryModel[]>(this.apiUrl)
  }
  getCategoryById(id:string){
    return this.http.get<CategoryModel>(`${this.apiUrl}/${id}`)
  }
  addCategory(data:any){
    return this.http.post(this.apiUrl,data)
  }
  updateCategory(data:any,id:string){
    return this.http.put(`${this.apiUrl}/${id}`,data)
  }
  deleteCategory(id:string){
    return this.http.delete(`${this.apiUrl}/${id}`)
  }
}
