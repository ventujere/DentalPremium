import { OrthoStory, StoryChapter } from '@core/models/clinic.models';

/**
 * ⚠️ TEXTOS DE EJEMPLO para la animación de entrada.
 * Reemplaza por la historia real de la fundación y por testimonios reales (con autorización del paciente).
 */
export const STORY_CHAPTERS: StoryChapter[] = [
  { label: '2019', title: 'Todo empezó con una idea', text: 'Un grupo de odontólogos quiso ofrecer atención especializada y cercana en un solo lugar.' },
  { label: '2023', title: 'Crecimos junto a nuestros pacientes', text: 'Sumamos especialidades, nuevas sedes y un equipo comprometido con cada sonrisa.' },
  { label: 'Hoy', title: 'Dental Premium', text: 'Un centro odontológico especializado, con 2 años de garantía en todos sus tratamientos.' }
];

export const ORTHO_STORIES: OrthoStory[] = [
  { name: '[Nombre del paciente]', treatment: 'Ortodoncia con brackets', duration: '[X] meses',
    quote: '[Testimonio real del paciente sobre su cambio de sonrisa.]' },
  { name: '[Nombre del paciente]', treatment: 'Ortodoncia estética', duration: '[X] meses',
    quote: '[Testimonio real del paciente sobre su experiencia en la clínica.]' },
  { name: '[Nombre del paciente]', treatment: 'Ortodoncia con brackets cerámicos', duration: '[X] meses',
    quote: '[Testimonio real del paciente sobre el resultado final.]' }
];
