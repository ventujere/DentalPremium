import { CoverageBlock, NavLink, ProcessStep, Specialty } from '@core/models/clinic.models';

export const NAV_LINKS: NavLink[] = [
  { label: 'Inicio', route: '/' },
  { label: 'Nosotros', route: '/', fragment: 'nosotros' },
  { label: 'Tratamientos', route: '/tratamientos' },
  { label: 'Doctores', route: '/doctores' },
  { label: 'Sedes', route: '/', fragment: 'sedes' },
  { label: 'Afiliados', route: '/afiliados' },
  { label: 'Novedades', route: '/novedades' },
 
];
/** Catálogo de especialidades y tratamientos. Ajusta lo que la clínica realmente ofrece. */
export const SPECIALTIES: Specialty[] = [
  {
    id: 'evaluacion', icon: '🔍', title: 'Evaluación y prevención',
    summary: 'Diagnóstico completo, controles y cuidado preventivo.',
    details: 'La base de una boca sana es prevenir a tiempo. Realizamos exámenes completos, radiografías y limpiezas profundas para evitar problemas mayores.',
    image: 'assets/images/specialties/evaluacion.jpg',
    treatments: [
      { name: 'Evaluación integral', description: 'Diagnóstico integral e interconsultas anuales de especialidad.' },
      { name: 'Atención de urgencias', description: 'Mitigación del dolor y atención prioritaria.' },
      { name: 'Radiografías periapicales', description: 'Control anual de dientes y raíces.' },
      { name: 'Controles dentales', description: 'Seguimiento de tratamientos y prótesis culminadas.' },
      { name: 'Limpieza dental (destartraje y profilaxis)', description: 'Eliminación de sarro y placa para encías sanas.' },
      { name: 'Aplicación de flúor', description: 'Refuerzo del esmalte para prevenir caries.' },
      { name: 'Sellantes de fosas y fisuras', description: 'Protección de molares, especialmente en niños.' }
    ]
  },
  {
    id: 'operatoria', icon: '🦷', title: 'Odontología restauradora',
    summary: 'Recupera la forma y función de tus dientes.',
    details: 'Devolvemos la fuerza y apariencia natural a las piezas dañadas por caries o fracturas, utilizando resinas estéticas del mismo color de tu diente.',
    image: 'assets/images/specialties/operatoria.jpg',
    treatments: [
      { name: 'Restauraciones con resina', description: 'Reparación de caries con material del color de tu diente.' },
      { name: 'Reconstrucción dental', description: 'Recuperación de piezas con gran pérdida de estructura.' },
      { name: 'Tratamiento de caries', description: 'Eliminación de caries y restauración de la pieza.' }
    ]
  },
  {
    id: 'endodoncia', icon: '🩻', title: 'Endodoncia',
    summary: 'Salva tu diente natural y elimina el dolor.',
    treatments: [
      { name: 'Tratamiento de conductos', description: 'Limpieza y sellado del interior del diente afectado.' },
      { name: 'Retratamiento de conductos', description: 'Nueva intervención cuando un tratamiento previo falló.' },
      { name: 'Control radiográfico endodóntico', description: 'Verificación del resultado con radiografías periapicales.' }
    ]
  },
  {
    id: 'cirugia', icon: '🩺', title: 'Exodoncia y cirugía oral',
    summary: 'Retiro de piezas dentales con técnica cuidadosa.',
    treatments: [
      { name: 'Exodoncia', description: 'Retiro de piezas dentales con control del dolor.' },
      { name: 'Extracciones dentales simples', description: 'Piezas con raíces accesibles y recuperación rápida.' },
      { name: 'Extracciones dentales complejas', description: 'Piezas retenidas o con anatomía difícil, con seguimiento.' },
      { name: 'Extracción de terceros molares', description: 'Retiro de muelas del juicio.' }
    ]
  },
  {
    id: 'ortodoncia', icon: '😁', title: 'Ortodoncia',
    summary: 'Alinea tu sonrisa y corrige tu mordida.',
    treatments: [
      { name: 'Ortodoncia con brackets metálicos', description: 'Tratamiento tradicional, resistente y efectivo.' },
      { name: 'Ortodoncia con brackets cerámicos', description: 'Brackets del color del diente, más discretos.' },
      { name: 'Ortodoncia estética', description: 'Alineación cuidando que el tratamiento se note lo menos posible.' },
      { name: 'Retenedores', description: 'Mantienen el resultado una vez terminado el tratamiento.' },
      { name: 'Controles de ortodoncia', description: 'Ajustes periódicos para avanzar según el plan.' }
    ]
  },
  {
    id: 'rehabilitacion', icon: '🔧', title: 'Prótesis y rehabilitación',
    summary: 'Recupera masticación, habla y estética.',
    treatments: [
      { name: 'Prótesis fijas', description: 'Coronas y puentes sobre dientes o implantes.' },
      { name: 'Prótesis removibles', description: 'Parciales o totales, cómodas y a tu medida.' },
      { name: 'Coronas dentales', description: 'Cobertura que protege y devuelve forma al diente.' },
      { name: 'Control de prótesis', description: 'Revisión y ajuste de prótesis culminadas.' }
    ]
  },
  {
    id: 'estetica', icon: '💎', title: 'Estética dental',
    summary: 'Una sonrisa más luminosa y armónica.',
    treatments: [
      { name: 'Blanqueamiento dental integral', description: 'Aclara el color de tus dientes de forma segura.' },
      { name: 'Carillas dentales', description: 'Láminas delgadas que mejoran forma y color.' },
      { name: 'Diseño de sonrisa', description: 'Plan estético personalizado según tu rostro.' }
    ]
  },
  {
    id: 'periodoncia', icon: '🌿', title: 'Periodoncia',
    summary: 'Encías sanas para dientes firmes.',
    treatments: [
      { name: 'Tratamiento de encías', description: 'Control de la inflamación y la enfermedad periodontal.' },
      { name: 'Raspado y alisado radicular', description: 'Limpieza profunda bajo la encía.' }
    ]
  },
  {
    id: 'odontopediatria', icon: '🧸', title: 'Odontopediatría',
    summary: 'Cuidado dental amable para los más pequeños.',
    treatments: [
      { name: 'Control dental infantil', description: 'Revisión y educación en higiene para niños.' },
      { name: 'Tratamientos preventivos infantiles', description: 'Flúor y sellantes adaptados a la edad.' },
      { name: 'Restauraciones en dientes de leche', description: 'Reparación de caries en piezas temporales.' }
    ]
  }
];

export const COVERAGE: CoverageBlock[] = [
  { title: 'Evaluación integral', tone: 'blue',
    points: ['Diagnóstico integral e interconsultas anuales de especialidad', 'Atención de urgencias (mitigación del dolor)'] },
  { title: 'Controles dentales', tone: 'green',
    points: ['Tratamientos culminados', 'Prótesis fijas y removibles culminadas'] },
  { title: 'Control anual', tone: 'mist', points: ['Radiografías periapicales'] },
  { title: 'Limpieza e higiene', tone: 'green', points: ['Limpieza dental (destartraje y profilaxis)'] },
  { title: 'Ortodoncia', tone: 'blue', points: ['Ortodoncia: brackets metálicos o cerámicos'] },
  { title: 'Prótesis', tone: 'mist', points: ['Cobertura en prótesis (fijas y removibles)'] },
  { title: 'Estética dental', tone: 'green', points: ['Blanqueamiento dental integral'] }
];

export const MEMBER_PERKS: string[] = [
  '2 años de garantía en todos nuestros tratamientos.',
  'Amplias facilidades de pago para todos nuestros tratamientos dentales.',
  'Atención personalizada y prioritaria.'
];

export const PROCESS_STEPS: ProcessStep[] = [
  { icon: '🔍', title: 'Evaluación', text: 'Revisamos tu salud bucal y te explicamos qué encontramos.' },
  { icon: '📋', title: 'Plan de tratamiento', text: 'Definimos qué hacer, en qué orden y con qué facilidades de pago.' },
  { icon: '👨‍⚕️', title: 'Tratamiento', text: 'Te atiende el especialista que corresponde a tu caso.' },
  { icon: '📊', title: 'Controles', text: 'Seguimos tu caso con controles y radiografías para cuidar el resultado.' }
];
