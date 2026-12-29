import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_LINKS } from '@core/data/clinic.data';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  // Escucha el scroll de la ventana de forma limpia en componentes standalone
  host: {
    '(window:scroll)': 'onScroll()'
  }
})
export class HeaderComponent {
  readonly links = NAV_LINKS;
  readonly open = signal(false);
  readonly scrolled = signal(false);

  onScroll(): void {
    this.scrolled.set(window.scrollY > 10);
  }

  toggle(): void {
    this.open.update((v) => !v);
  }

  close(): void {
    this.open.set(false);
  }
}