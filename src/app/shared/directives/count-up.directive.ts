import { Directive, ElementRef, Input, OnDestroy, OnInit, inject } from '@angular/core';

/** Cuenta de 0 al número indicado cuando es visible. Uso: <span [appCountUp]="9"> */
@Directive({ selector: '[appCountUp]', standalone: true })
export class CountUpDirective implements OnInit, OnDestroy {
  @Input({ required: true, alias: 'appCountUp' }) target = 0;
  @Input() duration = 1400;
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.textContent = '0';
    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this.observer?.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / this.duration, 1);
        node.textContent = String(Math.round(this.target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    this.observer.observe(node);
  }

  ngOnDestroy(): void { this.observer?.disconnect(); }
}
