import { Component, computed, inject, signal } from '@angular/core';
import { RequisitionService } from './requisition.service';
import { RequisitionStatus, RequisitionStatusFilter } from './requisition.model';

@Component({
  selector: 'app-requisition-list',
  templateUrl: './requisition-list.component.html',
})
export class RequisitionListComponent {
  private readonly requisitionService = inject(RequisitionService);

  protected readonly requisitions = signal(this.requisitionService.getAll());
  protected readonly searchTerm = signal('');
  protected readonly selectedStatus = signal<RequisitionStatusFilter>('Todas');
  protected readonly statusOptions: readonly {
    value: RequisitionStatusFilter;
    label: string;
  }[] = [
    { value: 'Todas', label: 'Todos los estados' },
    { value: 'Borrador', label: 'Borrador' },
    { value: 'Pendiente', label: 'Pendiente' },
    { value: 'Aprobada', label: 'Aprobada' },
    { value: 'Rechazada', label: 'Rechazada' },
    { value: 'Anulada', label: 'Anulada' },
  ];

  protected readonly filteredRequisitions = computed(() => {
    const query = this.searchTerm().trim().toLocaleLowerCase('es-CO');
    const status = this.selectedStatus();

    return this.requisitions().filter((requisition) => {
      const matchesStatus = status === 'Todas' || requisition.status === status;
      const searchableText =
        `${requisition.number} ${requisition.requester} ${requisition.area}`.toLocaleLowerCase(
          'es-CO',
        );

      return matchesStatus && searchableText.includes(query);
    });
  });

  protected readonly pendingCount = computed(
    () => this.requisitions().filter((requisition) => requisition.status === 'Pendiente').length,
  );
  protected readonly approvedCount = computed(
    () => this.requisitions().filter((requisition) => requisition.status === 'Aprobada').length,
  );

  protected statusClass(status: string): string {
    return status.toLocaleLowerCase('es-CO');
  }

  protected updateSearch(event: Event): void {
    const input = event.target;
    if (input instanceof HTMLInputElement) {
      this.searchTerm.set(input.value);
    }
  }

  protected updateStatus(event: Event): void {
    const select = event.target;
    if (!(select instanceof HTMLSelectElement)) {
      return;
    }

    const selectedOption = this.statusOptions.find((option) => option.value === select.value);
    if (selectedOption) {
      this.selectedStatus.set(selectedOption.value);
    }
  }
}
