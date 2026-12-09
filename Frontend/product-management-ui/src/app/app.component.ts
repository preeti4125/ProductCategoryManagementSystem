import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <a class="navbar-brand" routerLink="/">Product Manager</a>
        <div class="navbar-nav">
          <a class="nav-link" routerLink="/products">Products</a>
          <a class="nav-link" routerLink="/categories">Categories</a>
        </div>
      </div>
    </nav>
    <main class="container py-4"><router-outlet /></main>
  `
})
export class AppComponent {}
