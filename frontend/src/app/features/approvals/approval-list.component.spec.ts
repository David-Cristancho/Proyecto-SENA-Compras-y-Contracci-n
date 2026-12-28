import { TestBed } from '@angular/core/testing';
import { ApprovalListComponent } from './approval-list.component';

describe('ApprovalListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovalListComponent],
    }).compileComponents();
  });

  it('shows the sample approvals', () => {
    const fixture = TestBed.createComponent(ApprovalListComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(4);
  });

  it('filters approvals by reference', () => {
    const fixture = TestBed.createComponent(ApprovalListComponent);
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector(
      'input[aria-label="Buscar aprobaciones"]',
    ) as HTMLInputElement;
    input.value = 'COT-2026-004';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(1);
    expect(rows[0].textContent).toContain('Laura Gómez');
  });
});
