export type ProcurementDocumentType = 'Orden de compra' | 'Contrato';
export type ProcurementDocumentStatus =
  'Emitida' | 'Anulada' | 'Recibida' | 'Firmado' | 'Activo' | 'Finalizado';
export type ProcurementDocumentTypeFilter = ProcurementDocumentType | 'Todos';
export type ProcurementDocumentStatusFilter = ProcurementDocumentStatus | 'Todos';

export interface ProcurementDocument {
  number: string;
  type: ProcurementDocumentType;
  requisitionNumber: string;
  supplierName: string;
  issuedAt: string;
  total: number;
  status: ProcurementDocumentStatus;
}
