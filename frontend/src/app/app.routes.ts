import { Routes } from '@angular/router';
import { LoginPageComponent } from './features/auth/login-page.component';
import { MainLayoutComponent } from './layout/main-layout.component';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginPageComponent },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'requisiciones',
        loadComponent: () =>
          import('./features/requisitions/requisition-list.component').then(
            (component) => component.RequisitionListComponent,
          ),
      },
      {
        path: 'proveedores',
        loadComponent: () =>
          import('./features/suppliers/supplier-list.component').then(
            (component) => component.SupplierListComponent,
          ),
      },
      {
        path: 'cotizaciones',
        loadComponent: () =>
          import('./features/quotations/quotation-list.component').then(
            (component) => component.QuotationListComponent,
          ),
      },
      {
        path: 'aprobaciones',
        loadComponent: () =>
          import('./features/approvals/approval-list.component').then(
            (component) => component.ApprovalListComponent,
          ),
      },
      {
        path: 'ordenes-contratos',
        loadComponent: () =>
          import('./features/procurement-documents/document-list.component').then(
            (component) => component.DocumentListComponent,
          ),
      },
      { path: '', pathMatch: 'full', redirectTo: 'requisiciones' },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
