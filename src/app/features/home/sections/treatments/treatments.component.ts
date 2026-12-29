import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { SPECIALTIES } from '@core/data/clinic.data';
import { BookingSelectionService } from '@core/services/booking-selection.service';

const norm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

@Component({
  selector: 'app-treatments',
  standalone: true,
  imports: [SectionHeadingComponent, RevealDirective],
  templateUrl: './treatments.component.html',
  styleUrl: './treatments.component.scss'
})
export class TreatmentsComponent {
  private selection = inject(BookingSelectionService);
  private router = inject(Router);

  readonly specialties = SPECIALTIES;
  readonly total = SPECIALTIES.reduce((n, s) => n + s.treatments.length, 0);
  readonly activeId = signal(SPECIALTIES[0].id);
  readonly query = signal('');

  readonly active = computed(() => this.specialties.find((s) => s.id === this.activeId()) ?? this.specialties[0]);

  /** Con búsqueda se recorre todo el catálogo; sin búsqueda, solo la especialidad activa. */
  readonly items = computed(() => {
    const q = norm(this.query().trim());
    if (!q) return this.active().treatments.map((t) => ({ ...t, specialtyId: this.active().id, specialty: this.active().title }));
    return this.specialties.flatMap((s) => s.treatments
      .filter((t) => norm(t.name + ' ' + t.description).includes(q))
      .map((t) => ({ ...t, specialtyId: s.id, specialty: s.title })));
  });

  choose(id: string): void { this.activeId.set(id); this.query.set(''); }
  book(specialtyId: string): void {
    this.selection.pick({ specialtyId });
    this.router.navigate(['/'], { fragment: 'contacto' });
  }
}
