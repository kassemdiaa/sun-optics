import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewsManegment } from './reviews-manegment';

describe('ReviewsManegment', () => {
  let component: ReviewsManegment;
  let fixture: ComponentFixture<ReviewsManegment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewsManegment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviewsManegment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
