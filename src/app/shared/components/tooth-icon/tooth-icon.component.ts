import { Component, Input } from '@angular/core';

/** Diente vectorial reutilizable. Es la base de las animaciones. */
@Component({
  selector: 'app-tooth-icon',
  standalone: true,
  templateUrl: './tooth-icon.component.html',
  styleUrl: './tooth-icon.component.scss'
})
export class ToothIconComponent {
  @Input() color = '#0BA7C9';
  @Input() shine = true;
}
