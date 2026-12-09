import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="p-5 mb-4 bg-light rounded-3">
      <h1 class="display-6">Product & Category Management</h1>
      <p class="lead">Manage your product catalogue from one place.</p>
      <a class="btn btn-primary me-2" routerLink="/products">Browse products</a>
      <a class="btn btn-outline-primary" routerLink="/categories">View categories</a>
    </section>
  `
})
export class HomeComponent {}
