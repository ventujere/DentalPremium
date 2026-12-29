import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToothIconComponent } from '@shared/components/tooth-icon/tooth-icon.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, ToothIconComponent],
  template: `
    <section class="nf">
      <div class="nf__tooth"><app-tooth-icon color="#8DBF3F" /></div>
      <h1>No encontramos esa página</h1>
      <p>El enlace puede estar mal escrito o ya no existe.</p>
      <a class="btn btn--primary" routerLink="/">Volver al inicio</a>
    </section>
  `,
  styles: [`
    .nf { min-height: 80vh; display: grid; place-content: center; justify-items: center; text-align: center; padding: 8rem 1.5rem 4rem; }
    .nf__tooth { width: 120px; height: 120px; margin-bottom: 1rem; animation: wobble 2.4s ease-in-out infinite; }
    @keyframes wobble { 50% { transform: rotate(10deg) translateY(-8px); } }
  `]
})
export class NotFoundComponent {}
