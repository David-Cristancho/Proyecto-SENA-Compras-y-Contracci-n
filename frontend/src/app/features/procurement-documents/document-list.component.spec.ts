import { TestBed } from '@angular/core/testing';
import { DocumentListComponent } from './document-list.component';

describe('DocumentListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentListComponent],
    }).compileComponents();
  });

  it('shows the sample purchase documents', () => {
    const fixture = TestBed.createComponent(DocumentListComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(4);
  });

  it('filters the list by document type', () => {
    const fixture = TestBed.createComponent(DocumentListComponent);
    fixture.detectChanges();

    const select = fixture.nativeElement.querySelector(
      'select[aria-label="Filtrar por tipo de documento"]',
    ) as HTMLSelectElement;
    select.value = 'Contrato';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('CON-2026-002');
  });
});
