import { Component, computed, inject, signal } from '@angular/core';
import { ProcurementDocumentStatusFilter, ProcurementDocumentTypeFilter } from './document.model';
import { ProcurementDocumentsService } from './procurement-documents.service';

@Component({
  selector: 'app-document-list',
  templateUrl: './document-list.component.html',
  styleUrl: './document-list.component.css',
})
export class DocumentListComponent {
  private readonly documentsService = inject(ProcurementDocumentsService);

  protected readonly documents = signal(this.documentsService.getAll());
  protected readonly searchTerm = signal('');
  protected readonly selectedType = signal<ProcurementDocumentTypeFilter>('Todos');
  protected readonly selectedStatus = signal<ProcurementDocumentStatusFilter>('Todos');
  protected readonly typeOptions: readonly {
    value: ProcurementDocumentTypeFilter;
    label: string;
  }[] = [
    { value: 'Todos', label: 'Todos los documentos' },
    { value: 'Orden de compra', label: 'Órdenes de compra' },
    { value: 'Contrato', label: 'Contratos' },
  ];
  protected readonly statusOptions: readonly {
    value: ProcurementDocumentStatusFilter;
    label: string;
  }[] = [
    { value: 'Todos', label: 'Todos los estados' },
    { value: 'Emitida', label: 'Emitida' },
    { value: 'Anulada', label: 'Anulada' },
    { value: 'Recibida', label: 'Recibida' },
    { value: 'Firmado', label: 'Firmado' },
    { value: 'Activo', label: 'Activo' },
    { value: 'Finalizado', label: 'Finalizado' },
  ];

  protected readonly filteredDocuments = computed(() => {
    const query = this.searchTerm().trim().toLocaleLowerCase('es-CO');
    const type = this.selectedType();
    const status = this.selectedStatus();

    return this.documents().filter((document) => {
      const text =
        `${document.number} ${document.requisitionNumber} ${document.supplierName}`.toLocaleLowerCase(
          'es-CO',
        );
      return (
        text.includes(query) &&
        (type === 'Todos' || document.type === type) &&
        (status === 'Todos' || document.status === status)
      );
    });
  });

  protected readonly orderCount = computed(
    () => this.documents().filter((document) => document.type === 'Orden de compra').length,
  );
  protected readonly contractCount = computed(
    () => this.documents().filter((document) => document.type === 'Contrato').length,
  );

  protected statusClass(status: string): string {
    return status.toLocaleLowerCase('es-CO');
  }

  protected formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  protected updateSearch(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm.set(event.target.value);
    }
  }

  protected updateType(event: Event): void {
    const select = event.target;
    if (!(select instanceof HTMLSelectElement)) {
      return;
    }

    const option = this.typeOptions.find((item) => item.value === select.value);
    if (option) {
      this.selectedType.set(option.value);
    }
  }

  protected updateStatus(event: Event): void {
    const select = event.target;
    if (!(select instanceof HTMLSelectElement)) {
      return;
    }

    const option = this.statusOptions.find((item) => item.value === select.value);
    if (option) {
      this.selectedStatus.set(option.value);
    }
  }
}
