import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Orders } from '../../service/orders';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderModel } from '../../models/orderModel';
import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-order-details',
  imports: [CommonModule],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css',
})
export class OrderDetails implements OnInit {
  order: OrderModel | null = null;

  constructor(
    private orderService: Orders,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.getOrderById(id);
    }
  }

  getOrderById(id: string) {
    this.orderService.getOrderById(id).subscribe({
      next: (data) => {
        this.order = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log('Error loading order details:', err);
      }
    });
  }

  cancelOrder() {
    if (!this.order) return;
    const orderId = this.order._id;
    
    if (confirm("Are you sure you want to cancel this order?")) {
      this.orderService.cancelOrder(orderId).subscribe({
        next: (res: any) => {
          alert("Order cancelled successfully!");
          this.getOrderById(orderId); // Refresh data
        },
        error: (err) => {
          console.error("Cancel order error:", err);
          alert(err.error?.message || "Failed to cancel order.");
        }
      });
    }
  }
}
