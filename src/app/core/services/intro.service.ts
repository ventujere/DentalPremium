import { Injectable, signal } from '@angular/core';

const KEY = 'dp-intro-seen';

/** Controla la animación de entrada: se muestra una vez por sesión y se puede repetir. */
@Injectable({ providedIn: 'root' })
export class IntroService {
  readonly open = signal(this.shouldShow());

  private shouldShow(): boolean {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return sessionStorage.getItem(KEY) !== '1';
    } catch { return true; }
  }

  close(): void {
    try { sessionStorage.setItem(KEY, '1'); } catch { /* modo privado */ }
    this.open.set(false);
  }

  replay(): void { window.scrollTo({ top: 0 }); this.open.set(true); }
}
