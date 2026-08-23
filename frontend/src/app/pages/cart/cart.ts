import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CartService } from '../../service/cart';
import { CartModel } from '../../models/cartModel';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { Orders } from '../../service/orders';
import { FormsModule } from '@angular/forms';

import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cart: CartModel | null = null; // Changed to null for easier template checks
  
  // Checkout form properties
  showCheckoutForm = false;
  useDefaultInfo = true;
  customPhone = '';
  customAddress = {
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: ''
  };
  isPlacingOrder = false;

  constructor(
    private cartServices: CartService,
    private orderService: Orders,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) { }

  ngOnInit(): void {
    this.showMyCart();
  }

  showMyCart() {
    this.cartServices.showMyCart().subscribe({
      next: (data) => {
        this.cart = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  incrementProductQuntity(id: string) {
    this.cartServices.incrementCartProduct(id).subscribe({
      next: () => {
        this.showMyCart(); // Refresh cart to update subtotal and totals
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  decrementProductQuntity(id: string) {
    this.cartServices.decrementCartProduct(id).subscribe({
      next: () => {
        this.showMyCart(); // Refresh cart
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  deleteProductFromCart(id: string) {
    this.cartServices.deleteProductFromCart(id).subscribe({
      next: () => {
        this.showMyCart(); // Refresh cart
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  clearCart() {
    this.cartServices.clearMyCart().subscribe({
      next: () => {
        this.showMyCart(); // Refresh cart
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  placeOrder() {
    this.isPlacingOrder = true;
    let payload: any = {};

    if (!this.useDefaultInfo) {
      payload = {
        shippingAddress: this.customAddress,
        phoneNumber: this.customPhone
      };
    }

    this.orderService.placeOrder(payload).subscribe({
      next: (res: any) => {
        this.isPlacingOrder = false;
        this.showCheckoutForm = false;
        this.router.navigate(['/order-details', res._id]);
      },
      error: (err) => {
        this.isPlacingOrder = false;
        console.log('Error placing order:', err);
        alert(err.error?.message || "Failed to place order. Check your shipping info.");
      }
    });
  }
}
