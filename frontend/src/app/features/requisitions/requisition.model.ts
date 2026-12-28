export type RequisitionStatus = 'Borrador' | 'Pendiente' | 'Aprobada' | 'Rechazada' | 'Anulada';

export interface Requisition {
  number: string;
  requester: string;
  area: string;
  createdAt: string;
  itemCount: number;
  status: RequisitionStatus;
}

export type RequisitionStatusFilter = RequisitionStatus | 'Todas';
