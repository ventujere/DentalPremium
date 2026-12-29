import { SocialPost } from '@core/models/clinic.models';

/**
 * ⚠️ PUBLICACIONES DE EJEMPLO. Copia aquí título, resumen, fecha y enlace de cada publicación real
 * (o sustituye este arreglo por una llamada a una API). `image` es opcional: assets/images/posts/xxx.jpg
 */
export const POSTS: SocialPost[] = [
  { id: 'p1', network: 'instagram', category: 'Ortodoncia', title: 'Resultado de un caso de ortodoncia', excerpt: 'Resumen de la publicación: describe el caso y el tiempo de tratamiento.', date: '2026-11-20', url: 'https://www.instagram.com/p/De-LFLFEZkb/' },
  { id: 'p2', network: 'facebook', category: 'Prevención', title: 'Cada cuánto debes hacerte una limpieza dental', excerpt: 'Resumen de la publicación sobre cuidado preventivo y control anual.', date: '2026-11-12', url: 'https://www.facebook.com/' },
  { id: 'p3', network: 'tiktok', category: 'Consejos', title: 'Tips rápidos para cepillarte mejor', excerpt: 'Video corto con recomendaciones de higiene diaria.', date: '2026-11-05', url: 'https://www.tiktok.com/' },
  { id: 'p4', network: 'instagram', category: 'Estética', title: 'Blanqueamiento dental: qué esperar', excerpt: 'Resumen de la publicación sobre el proceso y los cuidados posteriores.', date: '2026-10-28', url: 'https://www.instagram.com/' },
  { id: 'p5', network: 'facebook', category: 'Comunidad', title: 'Jornada de atención en nuestras sedes', excerpt: 'Resumen de la jornada, fechas y servicios incluidos.', date: '2026-10-15', url: 'https://www.facebook.com/' },
  { id: 'p6', network: 'instagram', category: 'Endodoncia', title: 'Mitos sobre el tratamiento de conductos', excerpt: 'Aclaramos lo que realmente se siente y cuánto dura el tratamiento.', date: '2026-10-02', url: 'https://www.instagram.com/' }
];
