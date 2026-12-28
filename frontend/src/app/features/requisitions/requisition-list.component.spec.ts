import { TestBed } from '@angular/core/testing';
import { RequisitionListComponent } from './requisition-list.component';

describe('RequisitionListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequisitionListComponent],
    }).compileComponents();
  });

  it('shows the sample requisitions', () => {
    const fixture = TestBed.createComponent(RequisitionListComponent);
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(4);
  });

  it('filters requisitions by number', () => {
    const fixture = TestBed.createComponent(RequisitionListComponent);
    fixture.detectChanges();

    const search = fixture.nativeElement.querySelector(
      'input[aria-label="Buscar requisiciones"]',
    ) as HTMLInputElement;
    search.value = 'REQ-2026-002';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(1);
    expect(rows[0].textContent).toContain('REQ-2026-002');
  });

  it('filters requisitions by status', () => {
    const fixture = TestBed.createComponent(RequisitionListComponent);
    fixture.detectChanges();

    const status = fixture.nativeElement.querySelector(
      'select[aria-label="Filtrar por estado"]',
    ) as HTMLSelectElement;
    status.value = 'Pendiente';
    status.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(1);
    expect(rows[0].textContent).toContain('Pendiente');
  });
});
