import { Injectable } from '@angular/core';
import { Approval } from './approval.model';

const SAMPLE_APPROVALS: readonly Approval[] = [
  {
    id: 'APR-2026-004',
    type: 'Cotización',
    reference: 'COT-2026-004',
    requester: 'Laura Gómez',
    reviewer: 'Coordinación de compras',
    submittedAt: '18/12/2026',
    status: 'Pendiente',
  },
  {
    id: 'APR-2026-003',
    type: 'Requisición',
    reference: 'REQ-2026-003',
    requester: 'Andrés Rojas',
    reviewer: 'Jefatura administrativa',
    submittedAt: '16/12/2026',
    status: 'Aprobada',
  },
  {
    id: 'APR-2026-002',
    type: 'Cotización',
    reference: 'COT-2026-002',
    requester: 'Camila Torres',
    reviewer: 'Coordinación de compras',
    submittedAt: '14/12/2026',
    status: 'Pendiente',
  },
  {
    id: 'APR-2026-001',
    type: 'Requisición',
    reference: 'REQ-2026-001',
    requester: 'Felipe Ruiz',
    reviewer: 'Jefatura administrativa',
    submittedAt: '10/12/2026',
    status: 'Rechazada',
  },
];

@Injectable({ providedIn: 'root' })
export class ApprovalService {
  getAll(): readonly Approval[] {
    return SAMPLE_APPROVALS;
  }
}
