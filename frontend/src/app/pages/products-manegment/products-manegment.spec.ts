import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsManegment } from './products-manegment';

describe('ProductsManegment', () => {
  let component: ProductsManegment;
  let fixture: ComponentFixture<ProductsManegment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsManegment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsManegment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
