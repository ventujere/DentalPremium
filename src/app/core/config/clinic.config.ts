import { environment } from '@env/environment';

/** Datos generales de la marca. Los datos por sede están en data/sedes.data.ts */
export const CLINIC = {
  name: 'Dental Premium',
  tagline: 'Centro Odontológico Especializado',
  phoneLabel: '+51 965 157 357',
  whatsapp: environment.whatsappNumber,
  email: 'contacto@dentalpremium.pe',
  social: {
    instagram: 'https://www.instagram.com/dentalpremium_oficial/',   // REEMPLAZAR por el perfil real
    facebook: 'https://www.facebook.com/DentalPremiumHuaral',
    tiktok: 'https://www.instagram.com/dentalpremium_oficial/'
  }
} as const;
