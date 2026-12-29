import { SpecialtyDetailData } from '@core/models/clinic.models';

export const SPECIALTY_DETAILS: Record<string, SpecialtyDetailData> = {
  estetica: {
    id: 'estetica',
    tagline: 'Armonía, luminosidad y naturalidad diseñadas para tu rostro',
    fullDescription:
      'La estética dental combina salud y arte para mejorar el color, la forma y la proporción de tus dientes sin perder naturalidad.',
    benefits: [
      'Resultados visibles desde las primeras sesiones.',
      'Diseño personalizado según las facciones de tu rostro.',
      'Materiales de alta resistencia que protegen tu esmalte natural.',
      'Mayor seguridad y confianza al sonreír.'
    ],
    procedure: [
      {
        title: '1. Escaneo y fotografía clínica',
        description: 'Analizamos tu sonrisa, tono dental y proporciones faciales para planificar el cambio ideal.',
        image: 'assets/images/specialties/estetica-paso1.jpg'
      },
      {
        title: '2. Prueba de diseño',
        description: 'Te mostramos una proyección del resultado esperado antes de iniciar el tratamiento.',
        image: 'assets/images/specialties/estetica-paso2.jpg'
      },
      {
        title: '3. Aplicación y pulido final',
        description: 'Realizamos el blanqueamiento o colocación de carillas cuidando cada detalle estético.',
        image: 'assets/images/specialties/estetica-paso3.jpg'
      }
    ],
    interactiveMode: 'slider',
    interactiveTitle: 'Simulador interactivo de luminosidad',
    interactiveSubtitle: 'Desliza la barra para experimentar cómo cambia la claridad de una sonrisa con estética dental.'
  },

  ortodoncia: {
    id: 'ortodoncia',
    tagline: 'Alineación precisa para una mordida sana y funcional',
    fullDescription:
      'Corregimos la posición de los dientes y la mordida mediante técnicas modernas que se adaptan a tu estilo de vida y edad.',
    benefits: [
      'Mejora la masticación y evita desgastes prematuros.',
      'Facilita la higiene diaria reduciendo riesgo de caries y sarro.',
      'Opciones discretas y resistentes según tu preferencia.',
      'Controles periódicos con seguimiento de progreso.'
    ],
    procedure: [
      {
        title: '1. Estudio ortodóntico',
        description: 'Evaluamos mordida, radiografías y espacio dental para definir el plan exacto.',
        image: 'assets/images/specialties/ortodoncia-paso1.jpg'
      },
      {
        title: '2. Colocación de brackets',
        description: 'Instalamos los brackets de forma cómoda, sin dolor y con indicaciones de cuidado.',
        image: 'assets/images/specialties/ortodoncia-paso2.jpg'
      },
      {
        title: '3. Controles y retención',
        description: 'Realizamos ajustes mensuales y, al finalizar, colocamos retenedores para mantener tu sonrisa fija.',
        image: 'assets/images/specialties/ortodoncia-paso3.jpg'
      }
    ],
    interactiveMode: 'braces',
    interactiveTitle: 'Personaliza tus brackets',
    interactiveSubtitle: 'Elige el tipo de bracket y combina el color de las ligas para ver cómo lucirían.'
  },

  endodoncia: {
    id: 'endodoncia',
    tagline: 'Salvamos tu diente natural y eliminamos el dolor',
    fullDescription:
      'Tratamos el interior del diente cuando la pulpa se inflama o infecta, evitando extracciones innecesarias.',
    benefits: [
      'Alivio rápido y efectivo del dolor dental.',
      'Conservas tu propia pieza dental en boca.',
      'Procedimiento con anestesia local totalmente controlado.',
      'Verificación con radiografías periapicales de precisión.'
    ],
    procedure: [
      {
        title: '1. Diagnóstico y anestesia',
        description: 'Confirmamos la pieza afectada con radiografía y aplicamos anestesia para una sesión sin molestias.'
      },
      {
        title: '2. Limpieza de conductos',
        description: 'Retiramos el tejido afectado y desinfectamos cuidadosamente el interior de la raíz.'
      },
      {
        title: '3. Sellado y restauración',
        description: 'Sellamos el conducto de forma hermética para devolverle fuerza al diente.'
      }
    ],
    interactiveMode: 'guide',
    interactiveTitle: '¿Qué molestia estás sintiendo?',
    interactiveSubtitle: 'Selecciona tu síntoma para conocer cómo te ayudamos en esta especialidad.',
    guideOptions: [
      {
        label: 'Dolor agudo al frío o calor',
        resultTitle: 'Evaluación de sensibilidad pulpar',
        resultText: 'Podría tratarse de una inflamación inicial del nervio. Una evaluación temprana permite salvar el diente rápidamente.',
        estimatedVisits: '1 a 2 citas'
      },
      {
        label: 'Dolor al masticar o hinchazón',
        resultTitle: 'Tratamiento de conductos prioritario',
        resultText: 'Atendemos la urgencia para aliviar la presión, limpiar el conducto y controlar la infección de forma segura.',
        estimatedVisits: '2 citas'
      },
      {
        label: 'Diente con endodoncia antigua que volvió a doler',
        resultTitle: 'Retratamiento de conductos',
        resultText: 'Revisamos el trabajo previo con radiografía, renovamos la limpieza interna y sellamos nuevamente la pieza.',
        estimatedVisits: '2 a 3 citas'
      }
    ]
  }
};