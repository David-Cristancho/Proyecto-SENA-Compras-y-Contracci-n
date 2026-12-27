import { Injectable } from '@angular/core';
import { Quotation } from './quotation.model';

const SAMPLE_QUOTATIONS: readonly Quotation[] = [
  {
    number: 'COT-2026-004',
    requisitionNumber: 'REQ-2026-004',
    supplierName: 'Suministros Andinos S.A.S.',
    total: 4850000,
    validUntil: '28/12/2026',
    status: 'Pendiente',
  },
  {
    number: 'COT-2026-003',
    requisitionNumber: 'REQ-2026-003',
    supplierName: 'Papelería Central S.A.S.',
    total: 1275000,
    validUntil: '30/12/2026',
    status: 'Aprobada',
  },
  {
    number: 'COT-2026-002',
    requisitionNumber: 'REQ-2026-002',
    supplierName: 'Equipos y Oficina Colombia',
    total: 2890000,
    validUntil: '02/01/2027',
    status: 'Registrada',
  },
  {
    number: 'COT-2026-001',
    requisitionNumber: 'REQ-2026-001',
    supplierName: 'Servicios Integrales del Norte',
    total: 760000,
    validUntil: '20/12/2026',
    status: 'Rechazada',
  },
];

@Injectable({ providedIn: 'root' })
export class QuotationService {
  getAll(): readonly Quotation[] {
    return SAMPLE_QUOTATIONS;
  }
}
