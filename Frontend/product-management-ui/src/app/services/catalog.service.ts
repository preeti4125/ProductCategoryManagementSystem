import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category, Product } from '../models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  getProducts(categoryId?: number, search?: string): Observable<Product[]> {
    let params = new HttpParams();
    if (categoryId !== undefined) params = params.set('categoryId', categoryId);
    if (search) params = params.set('search', search);
    return this.http.get<Product[]>(`${this.base}/products`, { params });
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.base}/categories`);
  }

  createProduct(product: Omit<Product, 'productId'>): Observable<Product> {
    return this.http.post<Product>(`${this.base}/products`, product);
  }

  createCategory(category: Omit<Category, 'categoryId'>): Observable<Category> {
    return this.http.post<Category>(`${this.base}/categories`, category);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/products/${id}`);
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/categories/${id}`);
  }
}
