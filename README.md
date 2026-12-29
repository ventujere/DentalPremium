# Dental Premium — Sitio web (Angular 18)

Stack: Angular 18 (standalone components, signals, control flow `@if/@for`), HTML, SCSS y TypeScript.

## Ejecutar
```bash
npm install
npm start          # http://localhost:4200
npm run build      # salida en dist/dental-premium
```

## ⚠️ Datos de ejemplo que debes reemplazar
Todo el contenido que no venía en tus imágenes está como ejemplo (`[Universidad]`, `Nombre Apellido`, `Av. Ejemplo 123`…).

| Qué | Archivo |
|---|---|
| Historia de fundación y testimonios de ortodoncia (animación de entrada) | `src/app/core/data/intro.data.ts` |
| Doctores: nombre, estudios, sedes, días y horarios, foto | `src/app/core/data/doctors.data.ts` |
| Sedes: dirección, teléfono, WhatsApp, coordenadas del mapa | `src/app/core/data/sedes.data.ts` |
| Personal de atención | `src/app/core/data/staff.data.ts` |
| Publicaciones de redes sociales | `src/app/core/data/posts.data.ts` |
| Tratamientos por especialidad | `src/app/core/data/clinic.data.ts` |
| Teléfono, correo, enlaces a redes | `src/app/core/config/clinic.config.ts` |
| Colores y tipografías | `src/styles/_variables.scss` |

## Citas conectadas al sistema de la clínica
`AppointmentService.submit()` envía `POST {apiUrl}/appointments` con este JSON:
```json
{ "patientName": "", "phone": "", "email": "", "sedeId": "sede-1", "specialtyId": "ortodoncia",
  "doctorId": "dra-ortodoncia", "date": "2026-12-10", "time": "10:00", "comment": "", "source": "web" }
```
y espera `{ "id": "...", "status": "received" }`.
- `src/environments/environment.ts` → `mockApi: true` simula el envío (desarrollo sin backend).
- Para producción: `mockApi: false` y `apiUrl` con la URL real (puede ser un webhook de Make).
- Si el sistema falla, el formulario ofrece enviar la misma solicitud por WhatsApp.
- El formulario solo permite días y horarios en los que el doctor elegido atiende.

## Estructura
```
src/app
├── core/       modelos, datos, servicios (citas, selección, intro) y configuración
├── shared/     directivas (reveal, tilt, count-up) y componentes (tooth-icon, tooth-mascot,
│               floating-teeth, cursor, whatsapp-float, section-heading)
├── layout/     header y footer
└── features/
    ├── intro/  animación de entrada (marca → historia → testimonios de ortodoncia → inicio)
    ├── home/sections/  hero, about, treatments, process, doctors, locations, coverage, blog, contact
    └── not-found/
```
Alias: `@core`, `@shared`, `@layout`, `@features`, `@env`.

## Animación de entrada
Se muestra una vez por sesión. Clic/Enter avanza, Esc u "Omitir" entra directo. Se desactiva con
"reducir movimiento". Se puede repetir desde Nosotros → "Ver la historia de nuestra clínica".

## Agregar contenido
- Nuevo doctor / sede / publicación / tratamiento: añade un objeto en su archivo de `core/data`.
- Nueva sección: carpeta en `features/home/sections/` y se registra en `home.component.ts`.
- Nueva página: `features/<nombre>/` y ruta lazy en `app.routes.ts`.
