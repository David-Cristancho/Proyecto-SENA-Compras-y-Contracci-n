import { TestBed } from '@angular/core/testing';
import { QuotationListComponent } from './quotation-list.component';

describe('QuotationListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuotationListComponent],
    }).compileComponents();
  });

  it('shows the sample quotations', () => {
    const fixture = TestBed.createComponent(QuotationListComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(4);
  });

  it('filters quotations by status', () => {
    const fixture = TestBed.createComponent(QuotationListComponent);
    fixture.detectChanges();

    const select = fixture.nativeElement.querySelector(
      'select[aria-label="Filtrar cotizaciones por estado"]',
    ) as HTMLSelectElement;
    select.value = 'Aprobada';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(1);
    expect(rows[0].textContent).toContain('COT-2026-003');
  });
});
