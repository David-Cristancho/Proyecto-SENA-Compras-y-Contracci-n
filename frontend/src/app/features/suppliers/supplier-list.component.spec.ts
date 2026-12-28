import { TestBed } from '@angular/core/testing';
import { SupplierListComponent } from './supplier-list.component';

describe('SupplierListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupplierListComponent],
    }).compileComponents();
  });

  it('shows the sample suppliers', () => {
    const fixture = TestBed.createComponent(SupplierListComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(4);
  });

  it('filters suppliers by NIT', () => {
    const fixture = TestBed.createComponent(SupplierListComponent);
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector(
      'input[aria-label="Buscar proveedores"]',
    ) as HTMLInputElement;
    input.value = '900123456';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(1);
    expect(rows[0].textContent).toContain('Suministros Andinos');
  });
});
