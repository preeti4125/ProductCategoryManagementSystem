import { Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CatalogService } from '../services/catalog.service';
import { Product } from '../models';

@Component({
  standalone: true,
  imports: [NgFor, NgIf, CurrencyPipe, FormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>Products</h2>
      <input class="form-control w-50" placeholder="Search products"
        [(ngModel)]="search" (ngModelChange)="load()" />
    </div>
    <div *ngIf="error" class="alert alert-danger">{{ error }}</div>
    <div class="table-responsive">
      <table class="table table-striped align-middle">
        <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th></tr></thead>
        <tbody>
          <tr *ngFor="let p of products">
            <td>{{ p.productName }}</td><td>{{ p.category?.categoryName || p.categoryId }}</td>
            <td>{{ p.price | currency:'INR' }}</td><td>{{ p.stockQuantity }}</td>
          </tr>
          <tr *ngIf="products.length === 0"><td colspan="4" class="text-center">No products found.</td></tr>
        </tbody>
      </table>
    </div>
  `
})
export class ProductsComponent implements OnInit {
  private readonly catalog = inject(CatalogService);
  products: Product[] = [];
  search = '';
  error = '';

  ngOnInit(): void { this.load(); }

  load(): void {
    this.catalog.getProducts(undefined, this.search).subscribe({
      next: data => { this.products = data; this.error = ''; },
      error: () => this.error = 'Unable to load products. Check that the API and database are running.'
    });
  }
}
