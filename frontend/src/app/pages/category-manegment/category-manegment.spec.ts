import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryManegment } from './category-manegment';

describe('CategoryManegment', () => {
  let component: CategoryManegment;
  let fixture: ComponentFixture<CategoryManegment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryManegment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryManegment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
