import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  template: `
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title notranslate" translate="no">Render docs</h1>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100vw;
      height: 100vh;
      min-height: 100dvh;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: linear-gradient(-45deg, #070b1e, #0f172a, #1e1b4b, #2e1065, #172554);
      background-size: 300% 300%;
      animation: gradientShift 12s ease infinite;
      color: #f8fafc;
      box-sizing: border-box;
      padding: 2rem;
    }

    @keyframes gradientShift {
      0% {
        background-position: 0% 50%;
      }
      50% {
        background-position: 100% 50%;
      }
      100% {
        background-position: 0% 50%;
      }
    }

    .hero {
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      width: 100%;
      max-width: 720px;
    }

    .hero-title {
      font-size: clamp(2.5rem, 6vw, 4.5rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.1;
      margin: 0;
      color: #f8fafc;
      text-shadow: 0 4px 24px rgba(0, 0, 0, 0.35);
    }
  `]
})
export class HomeComponent {}
