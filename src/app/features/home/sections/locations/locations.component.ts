import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { SEDES } from '@core/data/sedes.data';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.scss'
})
export class LocationsComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly sedes = SEDES;

  // Índice de la sede seleccionada actualmente (0 = primera sede)
  readonly activeIndex = signal(0);

  // Sede activa con respaldo seguro por si la lista estuviera vacía
  readonly activeSede = computed(() => {
    if (!this.sedes.length) return null;
    return this.sedes[this.activeIndex()] ?? this.sedes[0];
  });

  // Autoriza la URL del iframe SOLO cuando cambia la sede activa (evita recargas)
  readonly activeMapUrl = computed<SafeResourceUrl | null>(() => {
    const url = this.activeSede()?.mapEmbedUrl?.trim();
    if (!url || !url.startsWith('https://')) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  /** Cambia la sede visible en el mapa y en la vista móvil */
  selectSede(index: number): void {
    this.activeIndex.set(index);
  }

  /** Deja solo números y '+' para que la llamada funcione en Android y iOS */
  formatPhoneHref(phone: string): string {
    return `tel:${phone.replace(/[^\d+]/g, '')}`;
  }

  /** Usa el enlace directo de Google Maps o genera uno automático con la dirección */
  /** Usa el enlace directo de Google Maps si es válido; si no, busca por dirección */
  getDirectionsUrl(address: string, customUrl?: string): string {
    const cleanCustom = customUrl?.trim();
    if (cleanCustom && cleanCustom.startsWith('https://')) {
      return cleanCustom;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  }
}