import { Doctor } from '@core/models/clinic.models';

const WEEK = [1, 2, 3, 4, 5, 6];
const MORNING = ['09:00', '10:00', '11:00', '12:00'];
const AFTERNOON = ['15:00', '16:00', '17:00', '18:00', '19:00'];
const ALL_DAY = [...MORNING, ...AFTERNOON];

/**
 * ⚠️ DATOS DE EJEMPLO: reemplazar por los doctores reales (nombre, estudios, colegiatura, foto).
 * Para agregar foto: guarda la imagen en src/assets/images/doctors/ y completa `photo`.
 */
export const DOCTORS: Doctor[] = [
  {
    id: 'dra-ortodoncia', name: 'Dra. Nombre Apellido', title: 'Cirujana dentista · Especialista en Ortodoncia',
    specialtyIds: ['ortodoncia'],
    bio: 'Acompaña tratamientos de ortodoncia metálica, cerámica y estética, desde el diagnóstico hasta la retención.',
    studies: ['Cirujano Dentista — [Universidad]', 'Especialidad en Ortodoncia y Ortopedia Maxilar — [Institución]', 'Cursos de ortodoncia estética — [Institución]'],
    experience: '[X] años de experiencia', sedeIds: ['sede-1', 'sede-2'], days: WEEK, slots: ALL_DAY
  },
  {
    id: 'dr-endodoncia', name: 'Dr. Nombre Apellido', title: 'Cirujano dentista · Especialista en Endodoncia',
    specialtyIds: ['endodoncia'],
    bio: 'Tratamiento de conductos y retratamientos con apoyo de radiografías periapicales de control.',
    studies: ['Cirujano Dentista — [Universidad]', 'Especialidad en Endodoncia — [Institución]'],
    experience: '[X] años de experiencia', sedeIds: ['sede-1'], days: [1, 3, 5], slots: AFTERNOON
  },
  {
    id: 'dr-cirugia', name: 'Dr. Nombre Apellido', title: 'Cirujano dentista · Cirugía oral',
    specialtyIds: ['cirugia'],
    bio: 'Exodoncias y extracciones simples y complejas, incluida la extracción de terceros molares.',
    studies: ['Cirujano Dentista — [Universidad]', 'Especialidad en Cirugía Bucal y Maxilofacial — [Institución]'],
    experience: '[X] años de experiencia', sedeIds: ['sede-1', 'sede-3'], days: [2, 4, 6], slots: MORNING
  },
  {
    id: 'dra-rehabilitacion', name: 'Dra. Nombre Apellido', title: 'Cirujana dentista · Rehabilitación oral',
    specialtyIds: ['rehabilitacion', 'estetica'],
    bio: 'Prótesis fijas y removibles, coronas y diseño de sonrisa con enfoque funcional y estético.',
    studies: ['Cirujano Dentista — [Universidad]', 'Especialidad en Rehabilitación Oral — [Institución]', 'Diplomado en Estética Dental — [Institución]'],
    experience: '[X] años de experiencia', sedeIds: ['sede-2', 'sede-3'], days: WEEK, slots: ALL_DAY
  },
  {
    id: 'dra-periodoncia', name: 'Dra. Nombre Apellido', title: 'Cirujana dentista · Periodoncia',
    specialtyIds: ['periodoncia', 'evaluacion'],
    bio: 'Cuidado de encías, limpieza profunda y programas de mantenimiento.',
    studies: ['Cirujano Dentista — [Universidad]', 'Especialidad en Periodoncia — [Institución]'],
    experience: '[X] años de experiencia', sedeIds: ['sede-1', 'sede-2'], days: [1, 2, 4, 5], slots: MORNING
  },
  {
    id: 'dra-odontopediatria', name: 'Dra. Nombre Apellido', title: 'Cirujana dentista · Odontopediatría',
    specialtyIds: ['odontopediatria', 'operatoria'],
    bio: 'Atención amable para niños y restauraciones con resina para toda la familia.',
    studies: ['Cirujano Dentista — [Universidad]', 'Especialidad en Odontopediatría — [Institución]'],
    experience: '[X] años de experiencia', sedeIds: ['sede-3'], days: WEEK, slots: AFTERNOON
  }
];
