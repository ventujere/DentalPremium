import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLINIC } from '@core/config/clinic.config';
import { NAV_LINKS, SPECIALTIES } from '@core/data/clinic.data';
import { SEDES } from '@core/data/sedes.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  readonly clinic = CLINIC;
  readonly links = NAV_LINKS;
  // Muestra las primeras 6 especialidades para equilibrar la columna en escritorio
  readonly specialties = SPECIALTIES.slice(0, 6);
  readonly sedes = SEDES;
  readonly year = new Date().getFullYear();

  // Controla qué sección plegable está abierta en modo celular ('nav' | 'spec' | null)
  readonly openSection = signal<'nav' | 'spec' | null>(null);

  // Deja solo dígitos y el signo '+' para que tel: funcione en todos los celulares
  readonly phoneHref = `tel:${this.clinic.phoneLabel.replace(/[^\d+]/g, '')}`;

  // Enlace directo a WhatsApp usando el número configurado en CLINIC
  readonly whatsappUrl = `https://wa.me/${this.clinic.whatsapp}?text=${encodeURIComponent(
    'Hola Dental Premium, quisiera información para agendar una cita.'
  )}`;

  /** Abre la sección tocada en celular; si ya estaba abierta, la cierra */
  toggleSection(section: 'nav' | 'spec'): void {
    this.openSection.update((current) => (current === section ? null : section));
  }

  /** Vuelve suavemente a la parte superior de la página */
  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}