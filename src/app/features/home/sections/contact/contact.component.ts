import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { SPECIALTIES } from '@core/data/clinic.data';
import { DOCTORS } from '@core/data/doctors.data';
import { SEDES } from '@core/data/sedes.data';
import { STAFF } from '@core/data/staff.data';
import { AppointmentRequest } from '@core/models/clinic.models';
import { AppointmentService } from '@core/services/appointment.service';
import { BookingSelectionService } from '@core/services/booking-selection.service';

type Status = 'idle' | 'sending' | 'ok' | 'error';
type Field = 'patientName' | 'phone' | 'email' | 'sedeId' | 'specialtyId' | 'doctorId' | 'date' | 'time' | 'consent';
const DAY_NAMES = ['domingos', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábados'];

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, SectionHeadingComponent, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private appointments = inject(AppointmentService);
  private selection = inject(BookingSelectionService);

  readonly sedes = SEDES;
  readonly specialties = SPECIALTIES;
  readonly staff = STAFF;
  readonly status = signal<Status>('idle');
  readonly confirmationId = signal('');
  readonly lastRequest = signal<AppointmentRequest | null>(null);

  readonly form = this.fb.nonNullable.group({
    patientName: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s]{7,15}$/)]],
    email: ['', [Validators.email]],
    sedeId: ['', Validators.required],
    specialtyId: ['', Validators.required],
    doctorId: ['', Validators.required],
    date: ['', Validators.required],
    time: ['', Validators.required],
    comment: [''],
    consent: [false, Validators.requiredTrue]
  });

  private readonly value = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });

  /** Doctores disponibles según la especialidad y la sede elegidas. */
  readonly doctors = computed(() => {
    const v = this.value();
    return DOCTORS.filter((d) =>
      (!v.specialtyId || d.specialtyIds.includes(v.specialtyId)) && (!v.sedeId || d.sedeIds.includes(v.sedeId)));
  });
  readonly doctor = computed(() => DOCTORS.find((d) => d.id === this.value().doctorId));
  readonly slots = computed(() => this.doctor()?.slots ?? []);
  readonly dateError = computed(() => {
    const date = this.value().date; const d = this.doctor();
    if (!date || !d) return '';
    const day = new Date(date + 'T00:00:00').getDay();
    return d.days.includes(day) ? '' : `${d.name} no atiende los ${DAY_NAMES[day]}. Elige otro día.`;
  });
  readonly minDate = (() => { const n = new Date(); n.setMinutes(n.getMinutes() - n.getTimezoneOffset()); return n.toISOString().slice(0, 10); })();

  constructor() {
    // Tarjetas de tratamiento / doctor / sede → rellenan el formulario.
    effect(() => {
      const patch: Record<string, string> = {};
      if (this.selection.specialtyId()) patch['specialtyId'] = this.selection.specialtyId();
      if (this.selection.doctorId()) patch['doctorId'] = this.selection.doctorId();
      if (this.selection.sedeId()) patch['sedeId'] = this.selection.sedeId();
      if (Object.keys(patch).length) this.form.patchValue(patch);
    }, { allowSignalWrites: true });

    // Si el doctor o el horario elegidos ya no son válidos, se limpian.
    effect(() => {
      const v = this.value();
      if (v.doctorId && !this.doctors().some((d) => d.id === v.doctorId)) this.form.patchValue({ doctorId: '' });
      else if (v.time && !this.slots().includes(v.time)) this.form.patchValue({ time: '' });
    }, { allowSignalWrites: true });
  }

  show(name: Field): boolean { const c = this.form.controls[name]; return c.invalid && c.touched; }
  sedeName(id: string): string { return SEDES.find((s) => s.id === id)?.name ?? ''; }
  setTime(t: string): void { this.form.controls.time.setValue(t); this.form.controls.time.markAsTouched(); }
  staffWhatsapp(s: { whatsapp: string; name: string }): string {
    return `https://wa.me/${s.whatsapp}?text=${encodeURIComponent('Hola Dental Premium, quisiera agendar una cita.')}`;
  }
  whatsappFallback(): string { const r = this.lastRequest(); return r ? this.appointments.whatsappUrl(r) : '#'; }

  submit(): void {
    if (this.form.invalid || this.dateError()) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const req: AppointmentRequest = {
      patientName: v.patientName.trim(), phone: v.phone.trim(), email: v.email.trim(),
      sedeId: v.sedeId, specialtyId: v.specialtyId, doctorId: v.doctorId,
      date: v.date, time: v.time, comment: v.comment.trim()
    };
    this.lastRequest.set(req);
    this.status.set('sending');
    this.appointments.submit(req).subscribe({
      next: (res) => { this.confirmationId.set(res.id); this.status.set('ok'); this.form.reset(); this.selection.pick({ specialtyId: '', doctorId: '', sedeId: '' }); },
      error: () => this.status.set('error')
    });
  }

  reset(): void { this.status.set('idle'); }
}
