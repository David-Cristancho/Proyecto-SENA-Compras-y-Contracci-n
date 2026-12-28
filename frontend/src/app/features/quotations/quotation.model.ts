export type QuotationStatus = 'Registrada' | 'Pendiente' | 'Aprobada' | 'Rechazada' | 'Anulada';
export type QuotationStatusFilter = QuotationStatus | 'Todas';

export interface Quotation {
  number: string;
  requisitionNumber: string;
  supplierName: string;
  total: number;
  validUntil: string;
  status: QuotationStatus;
}
