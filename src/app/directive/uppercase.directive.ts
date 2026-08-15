import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appUppercase]'
})
export class UppercaseDirective {
  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: InputEvent): void {
    const input = event.target as HTMLInputElement;
    const start = input.selectionStart;
    const end = input.selectionEnd;

    const upperValue = input.value.toUpperCase();
    input.value = upperValue;

    // Sync Angular form model
    if (this.ngControl?.control) {
      this.ngControl.control.setValue(upperValue, { emitEvent: false });
    }

    // Preserve cursor position
    input.setSelectionRange(start, end);
  }
}