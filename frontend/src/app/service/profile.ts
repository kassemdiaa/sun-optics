import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProfileModel } from '../models/profileModel';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private apiUrl='https://sun-optics-gey7wlhx1-kassem-diaa.vercel.app/api/profile'
  constructor(private http:HttpClient){}
  showProfile(){
    return this.http.get<ProfileModel>(this.apiUrl)
  }
  updateProfile(data : any){
    return this.http.put(this.apiUrl,data)
  }
}
