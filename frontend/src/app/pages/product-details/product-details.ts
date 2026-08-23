import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Products } from '../../service/products';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductModel } from '../../models/productModel';
import { CommonModule } from '@angular/common';
import { CartService } from '../../service/cart';
import { Auth } from '../../service/auth';
import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  product: ProductModel | null = null;
  quantity: number = 1; // Default quantity

  constructor(
    private route: ActivatedRoute,
    private productsService: Products,
    private cartService: CartService,
    private authService: Auth,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) { }
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.getProductDetails(id);
    }
  }
  getProductDetails(id: string): void {
    this.productsService.getProductById(id).subscribe({
      next: (data) => {
        this.product = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
  addToCart() {
    if (!this.authService.islogin()) {
      alert("Please login first to add products to your cart.");
      this.router.navigate(['/login']);
      return;
    }
    const data = {
      productId: this.product?._id,
      quantity: this.quantity
    }
    this.cartService.addProductToCart(data).subscribe({
      next:(res: any)=>{
        console.log("product added to cart");
        this.router.navigate(['/cart']);
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}
