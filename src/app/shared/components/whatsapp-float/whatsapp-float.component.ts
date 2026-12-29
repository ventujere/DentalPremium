import { Component } from '@angular/core';
import { CLINIC } from '@core/config/clinic.config';

@Component({
  selector: 'app-whatsapp-float',
  standalone: true,
  templateUrl: './whatsapp-float.component.html',
  styleUrl: './whatsapp-float.component.scss'
})
export class WhatsappFloatComponent {
  readonly url = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent('Hola Dental Premium, quisiera información.')}`;
}
