import { Directive, ElementRef, Input, OnDestroy, OnInit, effect, inject } from '@angular/core';
import { IntroService } from '@core/services/intro.service';

/** Aparece suavemente al entrar en pantalla (espera a que termine la animación de entrada). */
@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnInit, OnDestroy {
  @Input() revealDelay = 0;
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private intro = inject(IntroService);
  private observer?: IntersectionObserver;
  private intersecting = false;
  private shown = false;

  constructor() {
    effect(() => { if (!this.intro.open() && this.intersecting) this.show(); });
  }

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('reveal');
    node.style.setProperty('--reveal-delay', `${this.revealDelay}ms`);
    if (typeof IntersectionObserver === 'undefined') { this.intersecting = true; this.show(); return; }
    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this.intersecting = true;
      if (!this.intro.open()) this.show();
    }, { threshold: 0.15 });
    this.observer.observe(node);
  }

  private show(): void {
    if (this.shown) return;
    this.shown = true;
    this.el.nativeElement.classList.add('is-visible');
    this.observer?.disconnect();
  }

  ngOnDestroy(): void { this.observer?.disconnect(); }
}
