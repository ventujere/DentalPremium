import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { environment } from '@env/environment';
import { CLINIC } from '@core/config/clinic.config';
import { DOCTORS } from '@core/data/doctors.data';
import { SEDES } from '@core/data/sedes.data';
import { SPECIALTIES } from '@core/data/clinic.data';
import { AppointmentRequest } from '@core/models/clinic.models';

export interface AppointmentResponse { id: string; status: 'received'; }

/**
 * Envía la cita al sistema de la clínica.
 * Contrato esperado: POST {apiUrl}/appointments  (JSON = AppointmentRequest)  →  { id, status }
 * Con `environment.mockApi = true` se simula la respuesta para desarrollar sin backend.
 */
@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private http = inject(HttpClient);

  submit(req: AppointmentRequest): Observable<AppointmentResponse> {
    if (environment.mockApi) {
      console.info('[mock] cita enviada al sistema:', req);
      return of<AppointmentResponse>({ id: 'MOCK-' + Date.now(), status: 'received' }).pipe(delay(900));
    }
    return this.http.post<AppointmentResponse>(`${environment.apiUrl}/appointments`, { ...req, source: 'web' });
  }

  /** Alternativa cuando el sistema no responde: la misma solicitud por WhatsApp. */
  whatsappUrl(req: AppointmentRequest): string {
    const sede = SEDES.find((s) => s.id === req.sedeId);
    const text = [
      'Hola Dental Premium, quiero agendar una cita.',
      `Paciente: ${req.patientName}`, `Teléfono: ${req.phone}`,
      `Especialidad: ${SPECIALTIES.find((s) => s.id === req.specialtyId)?.title ?? '-'}`,
      `Doctor: ${DOCTORS.find((d) => d.id === req.doctorId)?.name ?? '-'}`,
      `Sede: ${sede?.name ?? '-'}`, `Fecha: ${req.date}  Hora: ${req.time}`,
      req.comment ? `Comentario: ${req.comment}` : ''
    ].filter(Boolean).join('\n');
    return `https://wa.me/${sede?.whatsapp ?? CLINIC.whatsapp}?text=${encodeURIComponent(text)}`;
  }
}
