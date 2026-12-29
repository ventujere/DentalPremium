import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ToothIconComponent } from '../tooth-icon/tooth-icon.component';

/**
 * Cursor con forma de diente (solo mouse real, no táctil).
 * - Sigue al puntero con inercia.
 * - Crece sobre enlaces y botones.
 * - Al hacer clic suelta una pequeña explosión de dientes.
 */
@Component({
  selector: 'app-cursor',
  standalone: true,
  imports: [ToothIconComponent],
  templateUrl: './cursor.component.html',
  styleUrl: './cursor.component.scss'
})
export class CursorComponent implements AfterViewInit, OnDestroy {
  @ViewChild('cursor', { static: true }) cursorRef!: ElementRef<HTMLElement>;

  private zone = inject(NgZone);
  private doc = inject(DOCUMENT);
  private target = { x: -100, y: -100 };
  private pos = { x: -100, y: -100 };
  private raf = 0;
  private enabled = false;

  private onMove = (e: PointerEvent) => {
    this.target.x = e.clientX; this.target.y = e.clientY;
    const hot = (e.target as Element | null)?.closest('a, button, input, select, textarea, [data-cursor]');
    this.cursorRef.nativeElement.classList.toggle('is-hot', !!hot);
    this.cursorRef.nativeElement.classList.add('is-on');
  };
  private onLeave = () => this.cursorRef.nativeElement.classList.remove('is-on');
  private onDown = (e: PointerEvent) => { this.cursorRef.nativeElement.classList.add('is-down'); this.burst(e.clientX, e.clientY); };
  private onUp = () => this.cursorRef.nativeElement.classList.remove('is-down');

  ngAfterViewInit(): void {
    this.enabled = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.enabled) return;

    this.doc.body.classList.add('has-tooth-cursor');
    this.zone.runOutsideAngular(() => {
      this.doc.addEventListener('pointermove', this.onMove, { passive: true });
      this.doc.addEventListener('pointerdown', this.onDown);
      this.doc.addEventListener('pointerup', this.onUp);
      this.doc.documentElement.addEventListener('mouseleave', this.onLeave);
      const loop = () => {
        this.pos.x += (this.target.x - this.pos.x) * 0.2;
        this.pos.y += (this.target.y - this.pos.y) * 0.2;
        this.cursorRef.nativeElement.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0)`;
        this.raf = requestAnimationFrame(loop);
      };
      loop();
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.doc.body.classList.remove('has-tooth-cursor');
    this.doc.removeEventListener('pointermove', this.onMove);
    this.doc.removeEventListener('pointerdown', this.onDown);
    this.doc.removeEventListener('pointerup', this.onUp);
    this.doc.documentElement.removeEventListener('mouseleave', this.onLeave);
  }

  private burst(x: number, y: number): void {
    const colors = ['#0BA7C9', '#8DBF3F', '#BFEAF4'];
    for (let i = 0; i < 7; i++) {
      const p = this.doc.createElement('span');
      const angle = (Math.PI * 2 * i) / 7 + Math.random() * 0.5;
      const dist = 38 + Math.random() * 42;
      p.className = 'tooth-burst';
      p.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(angle) * dist}px;--dy:${Math.sin(angle) * dist}px;--c:${colors[i % 3]}`;
      this.doc.body.appendChild(p);
      setTimeout(() => p.remove(), 700);
    }
  }
}
