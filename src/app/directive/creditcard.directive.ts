import { Directive, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective {
  constructor(@Optional() private ngControl: NgControl) {}

  @HostListener('input', ['$event'])
  onInput(event: InputEvent): void {
    const input = event.target as HTMLInputElement;
    // Strip non-digits
    let digits = input.value.replace(/\D/g, '');

    // Restrict max length to 16 digits
    if (digits.length > 16) {
      digits = digits.substring(0, 16);
    }

    // Split into 4-digit chunks
    const chunks = digits.match(/.{1,4}/g);
    const formatted = chunks ? chunks.join(' ') : '';

    // Update visual input display
    input.value = formatted;

    // Sync Angular form model
    if (this.ngControl?.control) {
      this.ngControl.control.setValue(formatted, { emitEvent: false });
    }
  }
}