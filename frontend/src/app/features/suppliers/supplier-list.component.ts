import { Component, computed, inject, signal } from '@angular/core';
import { SupplierService } from './supplier.service';
import { SupplierStatusFilter } from './supplier.model';

@Component({
  selector: 'app-supplier-list',
  templateUrl: './supplier-list.component.html',
  styleUrl: './supplier-list.component.css',
})
export class SupplierListComponent {
  private readonly supplierService = inject(SupplierService);

  protected readonly suppliers = signal(this.supplierService.getAll());
  protected readonly searchTerm = signal('');
  protected readonly selectedStatus = signal<SupplierStatusFilter>('Todos');
  protected readonly statusOptions: readonly {
    value: SupplierStatusFilter;
    label: string;
  }[] = [
    { value: 'Todos', label: 'Todos los estados' },
    { value: 'Activo', label: 'Activo' },
    { value: 'Inactivo', label: 'Inactivo' },
  ];

  protected readonly filteredSuppliers = computed(() => {
    const query = this.searchTerm().trim().toLocaleLowerCase('es-CO');
    const status = this.selectedStatus();

    return this.suppliers().filter((supplier) => {
      const text =
        `${supplier.taxId} ${supplier.name} ${supplier.email} ${supplier.category}`.toLocaleLowerCase(
          'es-CO',
        );
      return text.includes(query) && (status === 'Todos' || supplier.status === status);
    });
  });

  protected readonly activeCount = computed(
    () => this.suppliers().filter((supplier) => supplier.status === 'Activo').length,
  );
  protected readonly inactiveCount = computed(
    () => this.suppliers().filter((supplier) => supplier.status === 'Inactivo').length,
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
