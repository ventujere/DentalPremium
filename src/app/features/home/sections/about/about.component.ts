import { Component, inject } from '@angular/core';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { CountUpDirective } from '@shared/directives/count-up.directive';
import { SPECIALTIES } from '@core/data/clinic.data';
import { DOCTORS } from '@core/data/doctors.data';
import { SEDES } from '@core/data/sedes.data';
import { IntroService } from '@core/services/intro.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealDirective, CountUpDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  private intro = inject(IntroService);

  readonly treatmentCount = SPECIALTIES.reduce((n, s) => n + s.treatments.length, 0);
  readonly doctorCount = DOCTORS.length;
  readonly sedeCount = SEDES.length;
  readonly values = [
    {
      title: 'Atención personalizada',
      text: 'Cada paciente recibe un plan pensado para su caso y atención prioritaria.'
    },
    {
      title: 'Respaldo en cada tratamiento',
      text: 'Todos nuestros tratamientos tienen 2 años de garantía.'
    },
    {
      title: 'Tratamientos al alcance',
      text: 'Amplias facilidades de pago para que no postergues tu salud bucal.'
    }
  ];

  replayStory(): void {
    this.intro.replay();
  }
}