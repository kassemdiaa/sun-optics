import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Orders } from '../../service/orders';
import { OrderModel } from '../../models/orderModel';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-order',
  imports: [CommonModule, RouterLink],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit{
  orders:OrderModel[] =[];
  constructor(
    private orderService:Orders,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ){}
  ngOnInit(): void {
    this.getAllMyOrders();
  }
  getAllMyOrders(){
    this.orderService.getMyOrders().subscribe({
      next:(data)=>{
        this.orders=data;
        this.cdr.detectChanges()
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}
