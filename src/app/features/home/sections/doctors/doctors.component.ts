import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { TiltDirective } from '@shared/directives/tilt.directive';
import { DOCTORS } from '@core/data/doctors.data';
import { SEDES } from '@core/data/sedes.data';
import { SPECIALTIES } from '@core/data/clinic.data';
import { BookingSelectionService } from '@core/services/booking-selection.service';
import { Doctor } from '@core/models/clinic.models';

const DAYS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [RevealDirective, TiltDirective],
  templateUrl: './doctors.component.html',
  styleUrl: './doctors.component.scss'
})
export class DoctorsComponent {
  private selection = inject(BookingSelectionService);
  private router = inject(Router);

  // Dos señales independientes: una para especialidad y otra para sede
  readonly specialtyFilter = signal('all');
  readonly sedeFilter = signal('all');
  readonly selected = signal<Doctor | null>(null);

  // Solo mostramos en los desplegables las especialidades y sedes que tengan al menos un doctor
  readonly specialtyFilters = SPECIALTIES.filter((s) =>
    DOCTORS.some((d) => d.specialtyIds.includes(s.id))
  );
  readonly sedeFilters = SEDES.filter((sede) =>
    DOCTORS.some((d) => d.sedeIds.includes(sede.id))
  );

  // Verifica si el usuario ha aplicado algún filtro (para mostrar el botón de limpiar)
  readonly hasActiveFilters = computed(
    () => this.specialtyFilter() !== 'all' || this.sedeFilter() !== 'all'
  );

  // Lista filtrada automáticamente cuando cambia cualquiera de los dos desplegables
  readonly doctors = computed(() => {
    const spec = this.specialtyFilter();
    const sede = this.sedeFilter();

    return DOCTORS.filter((d) => {
      const matchesSpec = spec === 'all' || d.specialtyIds.includes(spec);
      const matchesSede = sede === 'all' || d.sedeIds.includes(sede);
      return matchesSpec && matchesSede;
    });
  });

  // Métodos para actualizar las señales cuando cambia el <select>
  onSpecialtyChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.specialtyFilter.set(value);
  }

  onSedeChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.sedeFilter.set(value);
  }

  // Restablece ambos desplegables a "Todos"
  resetFilters(): void {
    this.specialtyFilter.set('all');
    this.sedeFilter.set('all');
  }

  initials(name: string): string {
    return name
      .replace(/^Dra?\.\s*/i, '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
  }

  specialtyTitle(id: string): string {
    return SPECIALTIES.find((s) => s.id === id)?.title ?? id;
  }

  sedeName(id: string): string {
    return SEDES.find((s) => s.id === id)?.name ?? id;
  }

  days(d: Doctor): string {
    return d.days.map((n) => DAYS[n]).join(', ');
  }

  sedes(d: Doctor): string {
    return d.sedeIds.map((id) => this.sedeName(id)).join(', ');
  }

  open(d: Doctor): void {
    this.selected.set(d);
  }

  close(): void {
    this.selected.set(null);
  }

  book(d: Doctor): void {
    // Si el usuario filtró por una sede o especialidad específica, la enviamos al formulario de cita
    const chosenSpecialty =
      this.specialtyFilter() !== 'all' ? this.specialtyFilter() : d.specialtyIds[0];
    const chosenSede =
      this.sedeFilter() !== 'all' ? this.sedeFilter() : d.sedeIds[0];

    this.selection.pick({
      doctorId: d.id,
      specialtyId: chosenSpecialty,
      sedeId: chosenSede
    });
    this.close();
    this.router.navigate(['/'], { fragment: 'contacto' });
  }

  @HostListener('document:keydown.escape')
  onEsc(): void {
    this.close();
  }
}