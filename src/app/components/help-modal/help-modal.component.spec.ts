import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelpModalComponent } from './help-modal.component';

describe('HelpModalComponent', () => {
  let component: HelpModalComponent;
  let fixture: ComponentFixture<HelpModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelpModalComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(HelpModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('se crea con el foco en el botón de cerrar', () => {
    expect(component).toBeTruthy();
    const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.querySelector('h2').id).toBe(dialog.getAttribute('aria-labelledby'));
    expect(document.activeElement).toBe(dialog.querySelector('button'));
  });

  it('impide que Tab saque el foco del diálogo', () => {
    const closeButton = fixture.nativeElement.querySelector('button');
    const event = new KeyboardEvent('keydown', {
      key: 'Tab',
      bubbles: true,
      cancelable: true
    });

    closeButton.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });

  it('impide que Shift+Tab saque el foco del diálogo', () => {
    const closeButton = fixture.nativeElement.querySelector('button');
    const event = new KeyboardEvent('keydown', {
      key: 'Tab',
      shiftKey: true,
      bubbles: true,
      cancelable: true
    });

    closeButton.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });

  it('emite closed al pulsar Escape', () => {
    const closed = vi.fn();
    component.closed.subscribe(closed);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

    expect(closed).toHaveBeenCalledOnce();
  });
});
