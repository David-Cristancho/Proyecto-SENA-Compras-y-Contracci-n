import { Component, computed, inject, signal } from '@angular/core';
import { ApprovalStatusFilter } from './approval.model';
import { ApprovalService } from './approval.service';

@Component({
  selector: 'app-approval-list',
  templateUrl: './approval-list.component.html',
  styleUrl: './approval-list.component.css',
})
export class ApprovalListComponent {
  private readonly approvalService = inject(ApprovalService);

  protected readonly approvals = signal(this.approvalService.getAll());
  protected readonly searchTerm = signal('');
  protected readonly selectedStatus = signal<ApprovalStatusFilter>('Todas');
  protected readonly statusOptions: readonly {
    value: ApprovalStatusFilter;
    label: string;
  }[] = [
    { value: 'Todas', label: 'Todos los estados' },
    { value: 'Pendiente', label: 'Pendiente' },
    { value: 'Aprobada', label: 'Aprobada' },
    { value: 'Rechazada', label: 'Rechazada' },
  ];

  protected readonly filteredApprovals = computed(() => {
    const query = this.searchTerm().trim().toLocaleLowerCase('es-CO');
    const status = this.selectedStatus();

    return this.approvals().filter((approval) => {
      const text =
        `${approval.id} ${approval.type} ${approval.reference} ${approval.requester} ${approval.reviewer}`.toLocaleLowerCase(
          'es-CO',
        );
      return text.includes(query) && (status === 'Todas' || approval.status === status);
    });
  });

  protected readonly pendingCount = computed(
    () => this.approvals().filter((approval) => approval.status === 'Pendiente').length,
  );
  protected readonly completedCount = computed(
    () => this.approvals().filter((approval) => approval.status !== 'Pendiente').length,
  );

  protected statusClass(status: string): string {
    return status.toLocaleLowerCase('es-CO');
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
