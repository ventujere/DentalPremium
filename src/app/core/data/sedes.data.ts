import { Sede } from '@core/models/clinic.models';

/** ⚠️ DATOS DE EJEMPLO: reemplazar por las direcciones y coordenadas reales (clic derecho en Google Maps → copiar coordenadas). */
export const SEDES: Sede[] = [
  {
    id: 'sede-1', 
    name: 'Sede Huaral 1', 
    address: 'Calle Morales Bermúdez 316, 2 Piso, Huaral, Lima',
    reference: "A media cuadra de la plaza principal",
    hours: "Lun - Sáb: 9:00 a. m. - 8:30 p. m.",
    phone: "967 804 693",
    whatsapp: "+51 965 157 357",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1006.7185361632731!2d-77.20775537091589!3d-11.495481924367397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91068bd191e7641b%3A0x95e78947da28d917!2sCLINICA%20DENTAL%20PREMIUM!5e1!3m2!1ses!2spe!4v1798044646107!5m2!1ses!2spe",
    mapsUrl: "https://maps.app.goo.gl/2Pfc9r4DK3Hb2iz77"

    
  },
  {
    id: 'sede-2', 
    name: 'Sede Huaral 2', 
    address: 'Calle Benjamin Vizquerra 264, 3er Piso, Huaral, Lima',
    reference: "Arriba de la compañia Claro ",
    hours: "Lun - Sáb: 9:00 a. m. - 8:30 p. m.",
    phone: "979 785 641",
    whatsapp: "+51 965 157 357",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d251.67907326702527!2d-77.20780815653237!3d-11.496109640505553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91068a1221be3b65%3A0xf01637385a0b720b!2sBenjamin%20Vizquerra%2C%20Huaral%2015201!5e1!3m2!1ses!2spe!4v1798047933201!5m2!1ses!2spe" ,
    mapsUrl: "https://maps.app.goo.gl/nRGWaVAFqpwWX5Vx9"
  },
  {
    id: 'sede-3', 
    name: 'Sede Comas', 
    address: 'Urb. El Alamo N° 121, Comas, Lima',
    reference: "Costado de Sodimac del Mall Plaza Comas",
    hours: "Lun - Sáb: 9:00 a. m. - 8:30 p. m.",
    phone: "965 157 357",
    whatsapp: "+51 965 157 357",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1005.1094230740001!2d-77.06715104432851!3d-11.937418023101387!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105d1a63b7ca7ef%3A0x4519184e7cb427a3!2sDental%20Premium%20Sede%203A!5e1!3m2!1ses!2spe!4v1798044464132!5m2!1ses!2spe",
    mapsUrl: "https://maps.app.goo.gl/FL84WDHvmDoQGnY47"
  }
];
