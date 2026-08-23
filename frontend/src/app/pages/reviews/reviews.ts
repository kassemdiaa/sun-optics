import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ReviewsService } from '../../service/reviews';
import { ReviewModel } from '../../models/reviewModel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css',
})
export class Reviews implements OnInit {
  reviews: ReviewModel[] = [];
  comment = '';

  constructor(
    private reviewsService: ReviewsService,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) { }

  ngOnInit(): void {
    this.getAllReviews();
  }

  getAllReviews() {
    this.reviewsService.getAllReviews().subscribe({
      next: (data) => {
        this.reviews = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log('Failed to fetch reviews:', err);
      }
    });
  }

  addReview(){
    const data = {
      comment: this.comment
    };
    this.reviewsService.addReview(data).subscribe({
      next: (res) => {
        console.log(res);
        this.comment = '';
        alert("Review submitted successfully! It will show up on the feed once approved by an admin.");
        this.getAllReviews();
      },
      error: (err) => {
        console.log(err);
        alert("Failed to submit review. Make sure you are logged in.");
      }
    });
  }
}
