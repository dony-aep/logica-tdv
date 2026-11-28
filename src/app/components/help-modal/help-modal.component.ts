import { afterNextRender, Component, ElementRef, output, viewChild } from '@angular/core';

@Component({
  selector: 'app-help-modal',
  templateUrl: './help-modal.component.html',
  styleUrl: './help-modal.component.css',
  host: {
    '(document:keydown.escape)': 'closed.emit()',
    // Cerrar es el único control del diálogo; Tab y Shift+Tab mantienen el foco dentro.
    '(keydown.tab)': '$event.preventDefault()',
    '(keydown.shift.tab)': '$event.preventDefault()'
  }
})
export class HelpModalComponent {
  readonly closed = output<void>();
  readonly closeButton = viewChild.required<ElementRef<HTMLButtonElement>>('closeButton');

  constructor() {
    afterNextRender(() => this.closeButton().nativeElement.focus());
  }
}
