export type SupplierStatus = 'Activo' | 'Inactivo';
export type SupplierStatusFilter = SupplierStatus | 'Todos';

export interface Supplier {
  taxId: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  status: SupplierStatus;
}
