import { Injectable } from '@angular/core';
import { ProcurementDocument } from './document.model';

const SAMPLE_DOCUMENTS: readonly ProcurementDocument[] = [
  {
    number: 'OC-2026-002',
    type: 'Orden de compra',
    requisitionNumber: 'REQ-2026-003',
    supplierName: 'Papelería Central S.A.S.',
    issuedAt: '17/12/2026',
    total: 1275000,
    status: 'Emitida',
  },
  {
    number: 'CON-2026-002',
    type: 'Contrato',
    requisitionNumber: 'REQ-2026-003',
    supplierName: 'Papelería Central S.A.S.',
    issuedAt: '18/12/2026',
    total: 1275000,
    status: 'Activo',
  },
  {
    number: 'OC-2026-001',
    type: 'Orden de compra',
    requisitionNumber: 'REQ-2026-001',
    supplierName: 'Servicios Integrales del Norte',
    issuedAt: '11/12/2026',
    total: 760000,
    status: 'Recibida',
  },
  {
    number: 'CON-2026-001',
    type: 'Contrato',
    requisitionNumber: 'REQ-2026-001',
    supplierName: 'Servicios Integrales del Norte',
    issuedAt: '12/12/2026',
    total: 760000,
    status: 'Finalizado',
  },
];

@Injectable({ providedIn: 'root' })
export class ProcurementDocumentsService {
  getAll(): readonly ProcurementDocument[] {
    return SAMPLE_DOCUMENTS;
  }
}
