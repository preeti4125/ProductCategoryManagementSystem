import { Component, OnInit, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { CatalogService } from '../services/catalog.service';
import { Category } from '../models';

@Component({
  standalone: true,
  imports: [NgFor, NgIf],
  template: `
    <h2 class="mb-3">Categories</h2>
    <div *ngIf="error" class="alert alert-danger">{{ error }}</div>
    <ul class="list-group">
      <li class="list-group-item" *ngFor="let category of categories">
        <strong>{{ category.categoryName }}</strong>
        <div class="text-secondary">{{ category.description }}</div>
      </li>
      <li class="list-group-item text-center" *ngIf="categories.length === 0">No categories found.</li>
    </ul>
  `
})
export class CategoriesComponent implements OnInit {
  private readonly catalog = inject(CatalogService);
  categories: Category[] = [];
  error = '';

  ngOnInit(): void {
    this.catalog.getCategories().subscribe({
      next: data => this.categories = data,
      error: () => this.error = 'Unable to load categories. Check that the API and database are running.'
    });
  }
}
