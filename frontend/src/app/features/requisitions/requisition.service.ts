import { Injectable } from '@angular/core';
import { Requisition } from './requisition.model';

const SAMPLE_REQUISITIONS: readonly Requisition[] = [
  {
    number: 'REQ-2026-004',
    requester: 'Laura Gómez',
    area: 'Tecnología',
    createdAt: '18/12/2026',
    itemCount: 3,
    status: 'Pendiente',
  },
  {
    number: 'REQ-2026-003',
    requester: 'Andrés Rojas',
    area: 'Administrativa',
    createdAt: '16/12/2026',
    itemCount: 5,
    status: 'Aprobada',
  },
  {
    number: 'REQ-2026-002',
    requester: 'Camila Torres',
    area: 'Operaciones',
    createdAt: '12/12/2026',
    itemCount: 2,
    status: 'Borrador',
  },
  {
    number: 'REQ-2026-001',
    requester: 'Felipe Ruiz',
    area: 'Tecnología',
    createdAt: '10/12/2026',
    itemCount: 1,
    status: 'Rechazada',
  },
];

@Injectable({ providedIn: 'root' })
export class RequisitionService {
  getAll(): readonly Requisition[] {
    return SAMPLE_REQUISITIONS;
  }
}
