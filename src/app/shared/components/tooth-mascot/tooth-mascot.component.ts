import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, inject } from '@angular/core';

/** Diente simpático cuyos ojos siguen el puntero y que sonríe más al acercarse. */
@Component({
  selector: 'app-tooth-mascot',
  standalone: true,
  templateUrl: './tooth-mascot.component.html',
  styleUrl: './tooth-mascot.component.scss'
})
export class ToothMascotComponent implements AfterViewInit, OnDestroy {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private zone = inject(NgZone);
  private move = (e: PointerEvent) => this.track(e);

  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => document.addEventListener('pointermove', this.move, { passive: true }));
  }

  ngOnDestroy(): void { document.removeEventListener('pointermove', this.move); }

  private track(e: PointerEvent): void {
    const r = this.host.nativeElement.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy) || 1;
    const k = Math.min(dist, 260) / 260;           // 0..1
    const el = this.host.nativeElement;
    el.style.setProperty('--px', `${(dx / dist) * 7 * k}px`);
    el.style.setProperty('--py', `${(dy / dist) * 6 * k}px`);
    el.style.setProperty('--smile', `${1 - k * 0.5}`);
  }
}
