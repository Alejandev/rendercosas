import { Routes } from '@angular/router';
import { PdfViewerComponent } from './pdf-viewer.component';
import { NotFoundComponent } from './not-found.component';
import { HomeComponent } from './home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Render docs' },
  { path: 'helados', component: PdfViewerComponent, data: { pdfUrl: 'helados artesanales.pdf' } },
  { path: 'curso', component: PdfViewerComponent, data: { pdfUrl: 'curso.pdf' } },
  { path: 'informe_arq', component: PdfViewerComponent, data: { pdfUrl: 'informe_arq.pdf' } },
  {
    path: 'expo2026',
    component: PdfViewerComponent,
    title: 'Tendedero de Arte - Expo 2026',
    data: { pdfUrl: 'Dossier_Expo_2026.pdf' }
  },
  {
    path: 'expo_2026_v2',
    component: PdfViewerComponent,
    title: 'Tendedero de Arte - Expo 2026',
    data: { pdfUrl: 'Dosier_Expo_2026_V2.pdf' }
  },
  {
    path: 'expo_2026_v3',
    component: PdfViewerComponent,
    title: 'Tendedero de Arte - Expo 2026',
    data: { pdfUrl: 'Dosier_Expo_2026_V3.pdf' }
  },
  {
    path: 'informe_cierre',
    component: PdfViewerComponent,
    title: 'Informe Cierre Dpto 701',
    data: { pdfUrl: 'Informe_Cierre_Dpto_701.pdf' }
  },
  {
    path: '404',
    component: NotFoundComponent,
    title: '404 - Página no encontrada'
  },
  {
    path: '**',
    redirectTo: '404'
  }
];
