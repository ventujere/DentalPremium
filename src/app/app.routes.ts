import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@features/home/home.component').then((m) => m.HomeComponent),
    title: 'Dental Premium | Centro Odontológico Especializado'
  },
  {
    path: 'tratamientos',
    loadComponent: () =>
      import('@features/home/sections/treatments/treatments.component').then(
        (m) => m.TreatmentsComponent
      ),
    title: 'Tratamientos | Dental Premium'
  },
  {
    path: 'doctores',
    loadComponent: () =>
      import('@features/home/sections/doctors/doctors.component').then(
        (m) => m.DoctorsComponent
      ),
    title: 'Nuestros Doctores | Dental Premium'
  },
  {
    path: 'doctores',
    loadComponent: () =>
      import('@features/home/sections/process/process.component').then(
        (m) => m.ProcessComponent
      ),
    title: 'Nuestro Proceso | Dental Premium'
  },
  {
    path: 'afiliados',
    loadComponent: () =>
      import('@features/home/sections/coverage/coverage.component').then(
        (m) => m.CoverageComponent
      ),
    title: 'Afiliados | Dental Premium'
  },
  {
    path: 'novedades',
    loadComponent: () =>
      import('@features/home/sections/blog/blog.component').then(
        (m) => m.BlogComponent
      ),
    title: 'Novedades | Dental Premium'
  },
  {
    path: 'especialidades',
    loadComponent: () =>
      import('@features/home/sections/specialties/specialties.component').then(
        (m) => m.SpecialtiesComponent
      ),
    title: 'Especialidades | Dental Premium'
  },
  {
    path: 'especialidades/:id',
    loadComponent: () =>
      import('@features/home/sections/specialties/specialty-detail/specialty-detail.component').then(
        (m) => m.SpecialtyDetailComponent
      ),
    title: 'Detalle de Especialidad | Dental Premium'
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('@features/home/sections/contact/contact.component').then(
        (m) => m.ContactComponent
      ),
    title: 'Agendar Cita | Dental Premium'
  },
  {
    path: '**',
    loadComponent: () =>
      import('@features/not-found/not-found.component').then(
        (m) => m.NotFoundComponent
      ),
    title: 'Página no encontrada | Dental Premium'
  }
];