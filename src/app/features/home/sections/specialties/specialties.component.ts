import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { SPECIALTIES } from '@core/data/clinic.data';

@Component({
  selector: 'app-specialties',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './specialties.component.html',
  styleUrl: './specialties.component.scss'
})
export class SpecialtiesComponent {
  readonly specialties = SPECIALTIES;
  readonly maxVisibleTreatments = 3;
}