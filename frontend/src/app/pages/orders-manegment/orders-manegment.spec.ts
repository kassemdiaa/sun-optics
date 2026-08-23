import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdersManegment } from './orders-manegment';

describe('OrdersManegment', () => {
  let component: OrdersManegment;
  let fixture: ComponentFixture<OrdersManegment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersManegment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrdersManegment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
