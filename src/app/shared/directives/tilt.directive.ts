import { Directive, ElementRef, HostListener, NgZone, inject } from '@angular/core';

/** Inclina la tarjeta siguiendo el mouse. Uso: <article appTilt> */
@Directive({ selector: '[appTilt]', standalone: true })
export class TiltDirective {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private zone = inject(NgZone);
  private readonly max = 7;

  @HostListener('mousemove', ['$event'])
  onMove(e: MouseEvent): void {
    this.zone.runOutsideAngular(() => {
      const r = this.el.nativeElement.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      this.el.nativeElement.style.transform =
        `perspective(800px) rotateX(${-y * this.max}deg) rotateY(${x * this.max}deg) translateY(-4px)`;
    });
  }

  @HostListener('mouseleave')
  onLeave(): void { this.el.nativeElement.style.transform = ''; }
}
