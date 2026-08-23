import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductModel } from '../../models/productModel';
import { Products } from '../../service/products';
import { Category } from '../../service/category';
import { CategoryModel } from '../../models/categoryModel';
import { LanguageService } from '../../service/language';
import { ThemeService } from '../../service/theme';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  products: ProductModel[] = [];
  categories: CategoryModel[] = [];
  selectedCategory = '';
  searchQuery = '';

  constructor(
    private productsServices: Products,
    private categoryServices: Category,
    public langService: LanguageService,
    public themeService: ThemeService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.getCategories();
    this.getProducts();
  }

  getCategories(): void {
    this.categoryServices.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load categories:', err);
      }
    });
  }

  getProducts(): void {
    this.productsServices.getAllProducts(this.selectedCategory || undefined, this.searchQuery || undefined).subscribe({
      next: (data) => {
        this.products = data.products;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load products:', err);
      }
    });
  }

  selectCategory(categoryName: string): void {
    this.selectedCategory = categoryName;
    this.getProducts();
  }
}
