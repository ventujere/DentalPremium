export type Tone = 'blue' | 'green' | 'mist' | 'deep';

export interface Treatment { name: string; description: string; }

export interface Specialty {
  id: string;
  icon: string;
  title: string;
  summary: string;
  details?: string; // Explicación más completa de la especialidad
  image?: string;   // Ruta de la imagen de ejemplo (ej. 'assets/images/specialties/ortodoncia.jpg')
  treatments: Treatment[];
}

export interface ProcedureStep {
  title: string;
  description: string;
  image?: string;
}

export interface InteractiveOption {
  label: string;
  resultTitle: string;
  resultText: string;
  estimatedVisits: string;
}

export interface SpecialtyDetailData {
  id: string;
  tagline: string;
  fullDescription: string;
  benefits: string[];
  procedure: ProcedureStep[];
  interactiveMode: 'slider' | 'braces' | 'guide';
  interactiveTitle: string;
  interactiveSubtitle: string;
  guideOptions?: InteractiveOption[];
  beforeImage?: string; // Opcional para el deslizador de Estética
  afterImage?: string;  // Opcional para el deslizador de Estética
}

export interface Doctor {
  id: string;
  name: string;
  title: string;                 // Ej.: "Cirujana dentista · Especialista en Endodoncia"
  specialtyIds: string[];
  bio: string;
  studies: string[];
  experience: string;
  sedeIds: string[];
  /** Días de atención: 0 = domingo ... 6 = sábado */
  days: number[];
  slots: string[];               // "HH:mm"
  photo?: string;                // ruta opcional, ej. assets/images/doctors/ana.jpg
}

export interface Sede {
  id: string;
  name: string;
  address: string;
  whatsapp?: string;     // ← Opcional: mantiene funcionando appointment.service.ts
  reference?: string;    // Ej: "A media cuadra de la plaza principal"
  hours?: string;        // Ej: "Lun - Sáb: 9:00 a. m. - 7:00 p. m."
  phone?: string;        // Ej: "999 888 777"
  mapEmbedUrl?: string;  // URL que sale en src="..." al compartir -> "Incorporar un mapa"
  mapsUrl?: string;      // Enlace normal de Google Maps para abrir la ruta externa
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  sedeId: string;
  phone: string;
  whatsapp: string;
  schedule: string;
}

export type Network = 'instagram' | 'facebook' | 'tiktok';

export interface SocialPost {
  id: string;
  network: Network;
  category: string;
  title: string;
  excerpt: string;
  date: string;                  // ISO
  url: string;
  image?: string;
}

export interface CoverageBlock { 
  title: string; 
  points: string[]; 
  tone: Tone; 
}
export interface NavLink { 
  label: string; 
  route: string;
  fragment?: string; 
}
export interface ProcessStep { 
  icon: string;
  title: string; 
  text: string; 
}

export interface StoryChapter { label: string; title: string; text: string; }
export interface OrthoStory { name: string; treatment: string; duration: string; quote: string; }

export interface AppointmentRequest {
  patientName: string;
  phone: string;
  email: string;
  sedeId: string;
  specialtyId: string;
  doctorId: string;
  date: string;                  // YYYY-MM-DD
  time: string;                  // HH:mm
  comment: string;
}
