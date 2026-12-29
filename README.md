# Dental Premium — Sitio web clínico

![Angular](https://img.shields.io/badge/Angular-18-DD0031?style=flat&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-Modular-CC6699?style=flat&logo=sass&logoColor=white)

Aplicación web responsiva para el centro odontológico especializado **Dental Premium**, construida con **Angular 18** usando arquitectura moderna (*standalone components*, *signals* y control de flujo nativo `@if` / `@for`). Reúne información institucional, catálogo de tratamientos y especialidades, equipo médico, sedes y un formulario de citas con respaldo por WhatsApp.

## Tabla de contenidos

- [Características principales](#características-principales)
- [Tecnologías](#tecnologías)
- [Requisitos previos](#requisitos-previos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Datos editables antes de publicar](#datos-editables-antes-de-publicar)
- [Sistema de citas y API](#sistema-de-citas-y-api)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Animación de entrada](#animación-de-entrada)
- [Cómo agregar contenido nuevo](#cómo-agregar-contenido-nuevo)
- [Repositorio y licencia](#repositorio-y-licencia)

## Características principales

- **Arquitectura modular y ligera:** componentes *standalone* con *signals* y rutas *lazy* para escalar fácilmente.
- **Diseño responsivo y unificado:** sistema de estilos en SCSS con variables y *mixins* compartidos para mantener coherencia visual entre escritorio, tablet y móvil.
- **Secciones completas de inicio:** Hero, Nosotros, Tratamientos, Especialidades (con vista de detalle por especialidad), Proceso, Garantía, Doctores, Sedes, Cobertura/Afiliados, Novedades/Blog y Contacto.
- **Solicitud de citas inteligente:** solo habilita los días y horarios en los que atiende el doctor seleccionado, soporta envío a un backend/webhook y ofrece respaldo automático por WhatsApp si la solicitud falla.
- **Experiencia interactiva y accesible:** animación de bienvenida por sesión, botón flotante de WhatsApp, directivas reutilizables (`reveal`, `tilt`, `count-up`), cursor personalizado en escritorio y soporte para preferencia del sistema `prefers-reduced-motion`.

## Tecnologías

| Tecnología | Uso en el proyecto |
| :--- | :--- |
| **Angular 18** | Framework principal (*standalone components*, *signals*, `@if` / `@for`) |
| **TypeScript** | Lógica, modelos tipados (`clinic.models.ts`), servicios y configuración |
| **HTML5** | Plantillas semánticas y accesibles |
| **SCSS** | Estilos modulares, variables globales y *mixins* responsivos |

## Requisitos previos

Antes de ejecutar el proyecto en tu computadora, asegúrate de tener instalado:

- **Node.js** (versión LTS compatible con Angular 18) y **npm**
- **Git** (para clonar el repositorio y gestionar versiones)

Puedes comprobar que están instalados ejecutando:

```bash
node -v
npm -v
git --version
```

## Instalación y ejecución

1. **Clona el repositorio y entra en la carpeta del proyecto:**

   ```bash
   git clone [https://github.com/ventujere/DentalPremium.git](https://github.com/ventujere/DentalPremium.git)
   cd DentalPremium
   ```

2. **Instala las dependencias:**

   ```bash
   npm install
   ```

3. **Ejecuta el servidor local de desarrollo:**

   ```bash
   npm start
   ```

   Abre `http://localhost:4200` en tu navegador. Los cambios que guardes recargarán la página automáticamente.

4. **Compila para producción:**

   ```bash
   npm run build
   ```

   Los archivos optimizados listos para publicar se generan en la carpeta `dist/dental-premium`.

## Datos editables antes de publicar

El proyecto incluye datos de ejemplo (`[Universidad]`, `Nombre Apellido`, `Av. Ejemplo 123`, entre otros) para facilitar el desarrollo. Actualiza cada archivo con la información real de la clínica antes de desplegar:

| Contenido | Archivo |
| :--- | :--- |
| Historia de fundación y testimonios de ortodoncia (intro) | `src/app/core/data/intro.data.ts` |
| Doctores: nombre, estudios, sedes, días, horarios y foto | `src/app/core/data/doctors.data.ts` |
| Sedes: dirección, teléfono, WhatsApp y coordenadas del mapa | `src/app/core/data/sedes.data.ts` |
| Personal de atención | `src/app/core/data/staff.data.ts` |
| Publicaciones y novedades de redes sociales | `src/app/core/data/posts.data.ts` |
| Tratamientos por especialidad | `src/app/core/data/clinic.data.ts` |
| Información detallada de cada especialidad | `src/app/core/data/specialty-details.data.ts` |
| Teléfono principal, correo y enlaces a redes sociales | `src/app/core/config/clinic.config.ts` |
| Paleta de colores, radios y tipografías | `src/styles/_variables.scss` |
| *Mixins* responsivos y espaciados globales | `src/styles/_mixins.scss` |
| Imágenes, logotipos e íconos locales | `src/assets/images/` |

## Sistema de citas y API

El servicio `AppointmentService.submit()` envía una petición `POST` a `{apiUrl}/appointments` con la siguiente estructura JSON:

```json
{
  "patientName": "",
  "phone": "",
  "email": "",
  "sedeId": "sede-1",
  "specialtyId": "ortodoncia",
  "doctorId": "dra-ortodoncia",
  "date": "2026-12-10",
  "time": "10:00",
  "comment": "",
  "source": "web"
}
```

**Respuesta esperada del servidor:**

```json
{
  "id": "...",
  "status": "received"
}
```

**Configuración por entorno:**

- **Desarrollo (sin backend):** en `src/environments/environment.ts`, mantén `mockApi: true` para simular el envío de citas.
- **Producción:** en `src/environments/environment.prod.ts` (y según corresponda en tu configuración de *build*), define `mockApi: false` y asigna a `apiUrl` la URL real del backend (también puede ser un webhook, por ejemplo de Make).
- **Respaldo ante errores:** si el envío al sistema falla, el formulario ofrece enviar automáticamente la misma solicitud por WhatsApp.
- **Validación de horarios:** el formulario solo permite elegir días y horarios en los que atiende el doctor seleccionado.

## Estructura del proyecto

```text
src/
├── assets/
│   └── images/                  # Fotografías, logotipos e íconos (clinica.jpg, logo_clinica.png, etc.)
├── environments/
│   ├── environment.ts           # Configuración de desarrollo (mockApi: true)
│   └── environment.prod.ts      # Configuración de producción
├── styles/
│   ├── _variables.scss          # Colores, tipografías, radios y breakpoints
│   └── _mixins.scss             # Mixins responsivos y utilidades SCSS
├── styles.scss                  # Estilos globales, botones, utilidades y cursor
└── app/
    ├── app.component.*          # Contenedor raíz de la aplicación
    ├── app.config.ts            # Configuración global de proveedores y rutas
    ├── app.routes.ts            # Definición de rutas
    ├── core/
    │   ├── config/              # Configuración general (clinic.config.ts)
    │   ├── data/                # Datos locales de la clínica, doctores, sedes, posts y especialidades
    │   ├── models/              # Interfaces TypeScript (clinic.models.ts)
    │   └── services/            # Servicios (appointment, booking-selection, intro)
    ├── shared/
    │   ├── components/          # cursor, floating-teeth, section-heading, tooth-icon,
    │   │                        # tooth-mascot, whatsapp-float
    │   └── directives/          # reveal, tilt, count-up
    ├── layout/
    │   ├── header/              # Barra de navegación superior
    │   └── footer/              # Pie de página institucional
    └── features/
        ├── intro/               # Animación de entrada
        ├── not-found/           # Vista 404 para rutas no encontradas
        └── home/
            ├── home.component.ts
            └── sections/
                ├── hero/
                ├── about/
                ├── treatments/
                ├── specialties/
                │   └── specialty-detail/
                ├── process/
                ├── guarantee/
                ├── doctors/
                ├── locations/
                ├── coverage/
                ├── blog/
                └── contact/
```

**Alias de importación configurados:** `@core`, `@shared`, `@layout`, `@features` y `@env`.

## Animación de entrada

La secuencia inicial sigue el orden **marca → historia → testimonios de ortodoncia → inicio** y se comporta así:

- Se reproduce **una vez por sesión**.
- **Clic** o **Enter** avanza al siguiente paso.
- **Esc** o el botón **"Omitir"** lleva directamente al sitio.
- Se desactiva automáticamente si el usuario tiene activada la opción **"reducir movimiento"** en su sistema operativo.
- Puede volver a reproducirse desde la sección **Nosotros → "Ver la historia de nuestra clínica"**.

## Cómo agregar contenido nuevo

| Tarea | Qué hacer |
| :--- | :--- |
| **Nuevo doctor, sede, publicación, tratamiento o especialidad** | Agrega un nuevo objeto respetando las interfaces de `src/app/core/models/clinic.models.ts` dentro del archivo correspondiente en `src/app/core/data/`. |
| **Nueva sección en la página de inicio** | Crea su carpeta en `src/app/features/home/sections/` y regístrala en `src/app/features/home/home.component.ts`. |
| **Nueva página** | Crea su carpeta en `src/app/features/<nombre>/` y declara su ruta *lazy* en `src/app/app.routes.ts`. |

## Repositorio y licencia

- **Repositorio:** [github.com/ventujere/DentalPremium](https://github.com/ventujere/DentalPremium)
- **Licencia:** define aquí el uso permitido del código (por ejemplo, *"Todos los derechos reservados — Dental Premium"* o *"Licencia MIT"* si deseas hacerlo de código abierto).