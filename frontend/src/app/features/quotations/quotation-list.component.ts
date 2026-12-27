import { Component, computed, inject, signal } from '@angular/core';
import { QuotationStatusFilter } from './quotation.model';
import { QuotationService } from './quotation.service';

@Component({
  selector: 'app-quotation-list',
  templateUrl: './quotation-list.component.html',
  styleUrl: './quotation-list.component.css',
})
export class QuotationListComponent {
  private readonly quotationService = inject(QuotationService);

  protected readonly quotations = signal(this.quotationService.getAll());
  protected readonly searchTerm = signal('');
  protected readonly selectedStatus = signal<QuotationStatusFilter>('Todas');
  protected readonly statusOptions: readonly {
    value: QuotationStatusFilter;
    label: string;
  }[] = [
    { value: 'Todas', label: 'Todos los estados' },
    { value: 'Registrada', label: 'Registrada' },
    { value: 'Pendiente', label: 'Pendiente' },
    { value: 'Aprobada', label: 'Aprobada' },
    { value: 'Rechazada', label: 'Rechazada' },
    { value: 'Anulada', label: 'Anulada' },
  ];

  protected readonly filteredQuotations = computed(() => {
    const query = this.searchTerm().trim().toLocaleLowerCase('es-CO');
    const status = this.selectedStatus();

    return this.quotations().filter((quotation) => {
      const text =
        `${quotation.number} ${quotation.requisitionNumber} ${quotation.supplierName}`.toLocaleLowerCase(
          'es-CO',
        );
      return text.includes(query) && (status === 'Todas' || quotation.status === status);
    });
  });

  protected readonly pendingCount = computed(
    () => this.quotations().filter((quotation) => quotation.status === 'Pendiente').length,
  );
  protected readonly approvedCount = computed(
    () => this.quotations().filter((quotation) => quotation.status === 'Aprobada').length,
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
