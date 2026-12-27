export type ApprovalStatus = 'Pendiente' | 'Aprobada' | 'Rechazada';
export type ApprovalStatusFilter = ApprovalStatus | 'Todas';
export type ApprovalType = 'Requisición' | 'Cotización';

export interface Approval {
  id: string;
  type: ApprovalType;
  reference: string;
  requester: string;
  reviewer: string;
  submittedAt: string;
  status: ApprovalStatus;
}
