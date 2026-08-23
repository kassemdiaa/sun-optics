import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Products } from '../../service/products';
import { Category } from '../../service/category';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductModel } from '../../models/productModel';
import { CategoryModel } from '../../models/categoryModel';

import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-products-manegment',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './products-manegment.html',
  styleUrl: './products-manegment.css',
})
export class ProductsManegment implements OnInit {
  productsList: ProductModel[] = [];
  categories: CategoryModel[] = [];
  isLoading = true;

  // Modals state
  isAddModalOpen = false;
  isEditModalOpen = false;

  // Form properties
  productName = '';
  productDescription = '';
  productPrice = 0;
  productStock = 0;
  productCategory = '';
  productBrand = '';
  selectedFile: File | null = null;
  
  editingProduct: ProductModel | null = null;
  errorMessage = '';

  constructor(
    private productService: Products,
    private categoryService: Category,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) {}

  ngOnInit(): void {
    this.getAllProducts();
    this.loadCategories();
  }

  getAllProducts(): void {
    this.isLoading = true;
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.productsList = data.products;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load products:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load categories:', err);
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  openAddModal(): void {
    this.productName = '';
    this.productDescription = '';
    this.productPrice = 0;
    this.productStock = 0;
    this.productCategory = this.categories[0]?.name || '';
    this.productBrand = '';
    this.selectedFile = null;
    this.errorMessage = '';
    this.isAddModalOpen = true;
    this.cdr.detectChanges();
  }

  closeAddModal(): void {
    this.isAddModalOpen = false;
    this.cdr.detectChanges();
  }

  addNewProduct(): void {
    if (!this.productName.trim() || this.productPrice <= 0 || this.productStock < 0 || !this.productCategory || !this.productBrand.trim()) {
      this.errorMessage = 'Please fill out all required fields with valid values.';
      return;
    }

    const formData = new FormData();
    formData.append('name', this.productName.trim());
    formData.append('description', this.productDescription.trim());
    formData.append('price', this.productPrice.toString());
    formData.append('stockQuntity', this.productStock.toString());
    formData.append('category', this.productCategory);
    formData.append('brand', this.productBrand.trim());
    if (this.selectedFile) {
      formData.append('image', this.selectedFile, this.selectedFile.name);
    }

    this.productService.addProduct(formData).subscribe({
      next: () => {
        this.isAddModalOpen = false;
        this.getAllProducts();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to add new product.';
        this.cdr.detectChanges();
      }
    });
  }

  openEditModal(product: ProductModel): void {
    this.editingProduct = product;
    this.productName = product.name;
    this.productDescription = product.description;
    this.productPrice = product.price;
    this.productStock = product.stockQuntity;
    this.productCategory = product.category;
    this.productBrand = product.brand;
    this.selectedFile = null;
    this.errorMessage = '';
    this.isEditModalOpen = true;
    this.cdr.detectChanges();
  }

  closeEditModal(): void {
    this.isEditModalOpen = false;
    this.editingProduct = null;
    this.cdr.detectChanges();
  }

  updateProduct(): void {
    if (!this.editingProduct) return;
    if (!this.productName.trim() || this.productPrice <= 0 || this.productStock < 0 || !this.productCategory || !this.productBrand.trim()) {
      this.errorMessage = 'Please fill out all required fields with valid values.';
      return;
    }

    const formData = new FormData();
    formData.append('name', this.productName.trim());
    formData.append('description', this.productDescription.trim());
    formData.append('price', this.productPrice.toString());
    formData.append('stockQuntity', this.productStock.toString());
    formData.append('category', this.productCategory);
    formData.append('brand', this.productBrand.trim());
    if (this.selectedFile) {
      formData.append('image', this.selectedFile, this.selectedFile.name);
    }

    this.productService.updateProduct(formData, this.editingProduct._id).subscribe({
      next: () => {
        this.isEditModalOpen = false;
        this.editingProduct = null;
        this.getAllProducts();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to update product.';
        this.cdr.detectChanges();
      }
    });
  }

  deleteProduct(id: string): void {
    if (confirm('Are you sure you want to delete this product from the inventory permanently?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.getAllProducts();
        },
        error: (err) => {
          alert(err.error?.message || 'Failed to delete product.');
        }
      });
    }
  }
}
