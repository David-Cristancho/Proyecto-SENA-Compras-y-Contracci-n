import { Injectable } from '@angular/core';
import { Supplier } from './supplier.model';

const SAMPLE_SUPPLIERS: readonly Supplier[] = [
  {
    taxId: '900123456-1',
    name: 'Suministros Andinos S.A.S.',
    email: 'ventas@suministros.example',
    phone: '601 555 0142',
    category: 'Tecnología',
    status: 'Activo',
  },
  {
    taxId: '901234567-2',
    name: 'Papelería Central S.A.S.',
    email: 'contacto@papeleriacentral.example',
    phone: '601 555 0183',
    category: 'Papelería',
    status: 'Activo',
  },
  {
    taxId: '830456789-3',
    name: 'Servicios Integrales del Norte',
    email: 'comercial@serviciosnorte.example',
    phone: '604 555 0107',
    category: 'Servicios',
    status: 'Inactivo',
  },
  {
    taxId: '900765432-4',
    name: 'Equipos y Oficina Colombia',
    email: 'pedidos@equiposoficina.example',
    phone: '602 555 0166',
    category: 'Mobiliario',
    status: 'Activo',
  },
];

@Injectable({ providedIn: 'root' })
export class SupplierService {
  getAll(): readonly Supplier[] {
    return SAMPLE_SUPPLIERS;
  }
}
