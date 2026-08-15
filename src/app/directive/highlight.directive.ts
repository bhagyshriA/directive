import { Directive, HostBinding, HostListener, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective implements OnInit {
  @Input() appHighlight = '#e0f2fe';
  @Input() defaultColor = 'transparent';

  @HostBinding('style.backgroundColor') backgroundColor!: string;
  @HostBinding('style.transition') transition = 'background-color 0.2s ease-in-out';

  ngOnInit(): void {
    this.backgroundColor = this.defaultColor;
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.backgroundColor = this.appHighlight || '#e0f2fe';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.backgroundColor = this.defaultColor;
  }
}