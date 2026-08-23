import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ReviewModel } from '../models/reviewModel';

@Injectable({
  providedIn: 'root',
})
export class ReviewsService {
  private apiUrl='http://localhost:3000/api/reviews'
  constructor(private http:HttpClient){}
  getAllReviews(){
    return this.http.get<ReviewModel[]>(this.apiUrl)
  }
  getUnAcceptedReviews(){
    return this.http.get<ReviewModel[]>(`${this.apiUrl}/non-accepted`)
  }
  addReview(data : any){
    return this.http.post(this.apiUrl,data)
  }
  acceptReview(id : string){
    return this.http.put(`${this.apiUrl}/${id}/accept`,{})
  }
  deleteReview(id : string){
    return this.http.delete(`${this.apiUrl}/${id}`)
  }
}
