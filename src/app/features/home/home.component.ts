import { Component } from '@angular/core';
import { HeroComponent } from './sections/hero/hero.component';
import { AboutComponent } from './sections/about/about.component';
import { ProcessComponent } from './sections/process/process.component';
import { LocationsComponent } from './sections/locations/locations.component';
import { GuaranteeComponent } from './sections/guarantee/guarantee.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    GuaranteeComponent,
    ProcessComponent,
    LocationsComponent
  ],
  template: `
    <app-hero />
    <app-about />
    <app-guarantee />
    <app-process />
    <app-locations />
  `
})
export class HomeComponent {}