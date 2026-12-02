import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found-container">
      <div class="not-found-content">
        <span class="error-code">404</span>
        <h1 class="error-title">Página no encontrada</h1>
        <p class="error-description">
          El documento o página que estás buscando no existe o fue movida.
        </p>
        <a routerLink="/" class="back-home-btn">
          Volver al inicio
        </a>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 80vh;
      width: 100%;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #111827;
      background-color: #ffffff;
      box-sizing: border-box;
      padding: 1.5rem;
    }

    .not-found-container {
      text-align: center;
      max-width: 480px;
      width: 100%;
      margin: auto;
    }

    .not-found-content {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .error-code {
      font-size: 6.5rem;
      font-weight: 800;
      line-height: 1;
      letter-spacing: -0.04em;
      color: #e5e7eb;
      margin-bottom: 0.5rem;
    }

    .error-title {
      font-size: 1.75rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #1f2937;
      margin: 0 0 0.75rem 0;
    }

    .error-description {
      font-size: 1rem;
      line-height: 1.5;
      color: #6b7280;
      margin: 0 0 2rem 0;
    }

    .back-home-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.75rem 1.5rem;
      font-size: 0.95rem;
      font-weight: 600;
      color: #ffffff;
      background-color: #111827;
      border-radius: 0.5rem;
      text-decoration: none;
      transition: background-color 0.2s ease, transform 0.1s ease;
      cursor: pointer;
    }

    .back-home-btn:hover {
      background-color: #374151;
    }

    .back-home-btn:active {
      transform: scale(0.98);
    }
  `]
})
export class NotFoundComponent {}
