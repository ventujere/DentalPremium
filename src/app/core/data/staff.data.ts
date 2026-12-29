import { StaffMember } from '@core/models/clinic.models';

/** ⚠️ DATOS DE EJEMPLO: personal de atención que coordina las citas. */
export const STAFF: StaffMember[] = [
  { id: 'staff-1', name: 'Nombre Apellido', role: 'Coordinación de citas', sedeId: 'sede-1',
    phone: '+51 900 000 001', whatsapp: '51900000001', schedule: 'Lun a sáb · 9:00 a 19:00' },
  { id: 'staff-2', name: 'Nombre Apellido', role: 'Asesoría de tratamientos y afiliaciones', sedeId: 'sede-2',
    phone: '+51 900 000 002', whatsapp: '51900000002', schedule: 'Lun a sáb · 9:00 a 18:00' },
  { id: 'staff-3', name: 'Nombre Apellido', role: 'Atención al paciente', sedeId: 'sede-3',
    phone: '+51 900 000 003', whatsapp: '51900000003', schedule: 'Lun a sáb · 10:00 a 18:00' }
];
