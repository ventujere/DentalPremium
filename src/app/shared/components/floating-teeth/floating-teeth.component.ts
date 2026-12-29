import { AfterViewInit, Component, ElementRef, Input, NgZone, OnDestroy, inject } from '@angular/core';
import { ToothIconComponent } from '../tooth-icon/tooth-icon.component';

interface FloatingTooth { x: number; y: number; size: number; depth: number; delay: number; color: string; rot: number; }

/** Capa decorativa de dientes flotantes que reaccionan al mouse (parallax). */
@Component({
  selector: 'app-floating-teeth',
  standalone: true,
  imports: [ToothIconComponent],
  templateUrl: './floating-teeth.component.html',
  styleUrl: './floating-teeth.component.scss'
})
export class FloatingTeethComponent implements AfterViewInit, OnDestroy {
  @Input() count = 9;

  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private zone = inject(NgZone);
  private move = (e: PointerEvent) => this.onMove(e);
  private raf = 0;
  private colors = ['#0BA7C9', '#8DBF3F', '#BFEAF4', '#D7EBB3'];

  teeth: FloatingTooth[] = [];

  ngAfterViewInit(): void {
    // Posiciones pseudoaleatorias deterministas (sin saltos entre cargas)
    this.teeth = Array.from({ length: this.count }, (_, i) => {
      const s = Math.sin(i * 9301 + 49297) * 233280;
      const r = s - Math.floor(s);
      return {
        x: (i * 83 + r * 40) % 96,
        y: (i * 37 + r * 55) % 90,
        size: 28 + Math.round(r * 54),
        depth: 0.4 + r * 1.6,
        delay: -r * 9,
        color: this.colors[i % this.colors.length],
        rot: -25 + r * 50
      };
    });
    this.zone.runOutsideAngular(() => window.addEventListener('pointermove', this.move, { passive: true }));
  }

  ngOnDestroy(): void {
    window.removeEventListener('pointermove', this.move);
    cancelAnimationFrame(this.raf);
  }

  private onMove(e: PointerEvent): void {
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(() => {
      const mx = (e.clientX / window.innerWidth - 0.5) * 2;
      const my = (e.clientY / window.innerHeight - 0.5) * 2;
      const el = this.host.nativeElement;
      el.style.setProperty('--mx', String(mx * 30));
      el.style.setProperty('--my', String(my * 30));
    });
  }
}
