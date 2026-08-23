import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ReviewsService } from '../../service/reviews';
import { ReviewModel } from '../../models/reviewModel';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-reviews-manegment',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reviews-manegment.html',
  styleUrl: './reviews-manegment.css',
})
export class ReviewsManegment implements OnInit {
  acceptedReviews: ReviewModel[] = [];
  pendingReviews: ReviewModel[] = [];

  constructor(
    private reviewsService: ReviewsService,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) {}

  ngOnInit(): void {
    this.loadReviews();
  }

  loadReviews(): void {
    this.reviewsService.getAllReviews().subscribe({
      next: (data) => {
        this.acceptedReviews = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load active reviews:', err);
      }
    });

    this.reviewsService.getUnAcceptedReviews().subscribe({
      next: (data) => {
        this.pendingReviews = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load pending reviews:', err);
      }
    });
  }

  acceptReview(id: string): void {
    this.reviewsService.acceptReview(id).subscribe({
      next: () => {
        this.loadReviews();
      },
      error: (err) => {
        console.error('Failed to accept review:', err);
      }
    });
  }

  deleteReview(id: string): void {
    if (confirm('Are you sure you want to delete this review permanently?')) {
      this.reviewsService.deleteReview(id).subscribe({
        next: () => {
          this.loadReviews();
        },
        error: (err) => {
          console.error('Failed to delete review:', err);
        }
      });
    }
  }
}
