import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Orders } from '../../service/orders';
import { AdminOrderModel } from '../../models/adminOrdersModel';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-orders-manegment',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './orders-manegment.html',
  styleUrl: './orders-manegment.css',
})
export class OrdersManegment implements OnInit {
  orders: AdminOrderModel[] = [];
  isLoading = true;

  constructor(
    private orderService: Orders,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) {}

  ngOnInit(): void {
    this.getAllOrders();
  }

  getAllOrders(): void {
    this.isLoading = true;
    this.orderService.getAllOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to fetch orders:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  deleteOrder(id: string): void {
    if (confirm('Are you sure you want to delete this order permanently from records?')) {
      this.orderService.deleteOrder(id).subscribe({
        next: () => {
          this.getAllOrders();
        },
        error: (err) => {
          console.error('Failed to delete order:', err);
        }
      });
    }
  }

  updateOrderStatus(id: string, newStatus: string): void {
    this.orderService.UpdateOrderStatus(id, { status: newStatus }).subscribe({
      next: () => {
        this.getAllOrders();
      },
      error: (err) => {
        console.error('Failed to update status:', err);
        alert('Failed to update status. Please try again.');
      }
    });
  }

  getItemsList(items: any[]): string {
    if (!items) return '';
    return items.map(i => `${i.name} (x${i.quantity})`).join(', ');
  }
}
