import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[darken-on-hover]'
})
export class DarkenOnHover {
  @Input() brilho: string = "70%"
  constructor(private el: ElementRef, private render :Renderer2) {}

  @HostListener('mouseover')
  dark(){
    this.render.setStyle(this.el.nativeElement, 'filter', `brightness(${this.brilho})`);
  }
  @HostListener('mouseleave')
  light(){
    this.render.setStyle(this.el.nativeElement, 'filter', `brightness(100%)`);
  }
}
