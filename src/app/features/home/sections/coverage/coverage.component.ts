import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { COVERAGE, MEMBER_PERKS } from '@core/data/clinic.data';

@Component({
  selector: 'app-coverage',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './coverage.component.html',
  styleUrl: './coverage.component.scss'
})
export class CoverageComponent {
  readonly blocks = COVERAGE;
  readonly perks = MEMBER_PERKS;
  readonly active = signal(0);
  toggle(i: number): void { this.active.set(this.active() === i ? -1 : i); }
}
