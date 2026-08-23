import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Category } from '../../service/category';
import { CategoryModel } from '../../models/categoryModel';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-category-manegment',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './category-manegment.html',
  styleUrl: './category-manegment.css',
})
export class CategoryManegment implements OnInit {
  categories: CategoryModel[] = [];
  isLoading = true;
  
  // Modal toggles
  isAddModalOpen = false;
  isEditModalOpen = false;
  
  // Form properties
  categoryName = '';
  categoryDescription = '';
  editingCategory: CategoryModel | null = null;
  errorMessage = '';

  constructor(
    private categoryService: Category,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) {}

  ngOnInit(): void {
    this.getAllCategories();
  }

  getAllCategories(): void {
    this.isLoading = true;
    this.categoryService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load categories:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  openAddModal(): void {
    this.categoryName = '';
    this.categoryDescription = '';
    this.errorMessage = '';
    this.isAddModalOpen = true;
    this.cdr.detectChanges();
  }

  closeAddModal(): void {
    this.isAddModalOpen = false;
    this.cdr.detectChanges();
  }

  createCategory(): void {
    if (!this.categoryName.trim()) {
      this.errorMessage = 'Category name cannot be empty.';
      return;
    }
    if (!this.categoryDescription.trim()) {
      this.errorMessage = 'Category description cannot be empty.';
      return;
    }
    
    this.categoryService.addCategory({ 
      name: this.categoryName.trim(),
      description: this.categoryDescription.trim()
    }).subscribe({
      next: () => {
        this.isAddModalOpen = false;
        this.getAllCategories();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to create category.';
        this.cdr.detectChanges();
      }
    });
  }

  openEditModal(category: CategoryModel): void {
    this.editingCategory = category;
    this.categoryName = category.name;
    this.categoryDescription = category.description || '';
    this.errorMessage = '';
    this.isEditModalOpen = true;
    this.cdr.detectChanges();
  }

  closeEditModal(): void {
    this.isEditModalOpen = false;
    this.editingCategory = null;
    this.cdr.detectChanges();
  }

  saveCategory(): void {
    if (!this.editingCategory) return;
    if (!this.categoryName.trim()) {
      this.errorMessage = 'Category name cannot be empty.';
      return;
    }
    if (!this.categoryDescription.trim()) {
      this.errorMessage = 'Category description cannot be empty.';
      return;
    }

    this.categoryService.updateCategory({ 
      name: this.categoryName.trim(),
      description: this.categoryDescription.trim()
    }, this.editingCategory._id).subscribe({
      next: () => {
        this.isEditModalOpen = false;
        this.editingCategory = null;
        this.getAllCategories();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to update category.';
        this.cdr.detectChanges();
      }
    });
  }

  deleteCategory(id: string): void {
    if (confirm('Are you sure you want to delete this category? This might affect products cataloging.')) {
      this.categoryService.deleteCategory(id).subscribe({
        next: () => {
          this.getAllCategories();
        },
        error: (err) => {
          alert(err.error?.message || 'Failed to delete category.');
        }
      });
    }
  }
}
