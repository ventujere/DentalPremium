import { Injectable, signal } from '@angular/core';

/** Lleva la elección hecha en tarjetas (tratamiento, doctor, sede) hacia el formulario de cita. */
@Injectable({ providedIn: 'root' })
export class BookingSelectionService {
  readonly specialtyId = signal('');
  readonly doctorId = signal('');
  readonly sedeId = signal('');

  pick(sel: { specialtyId?: string; doctorId?: string; sedeId?: string }): void {
    if (sel.specialtyId !== undefined) this.specialtyId.set(sel.specialtyId);
    if (sel.doctorId !== undefined) this.doctorId.set(sel.doctorId);
    if (sel.sedeId !== undefined) this.sedeId.set(sel.sedeId);
  }
}
