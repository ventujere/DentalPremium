import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '@shared/directives/reveal.directive';

interface GuaranteeReason {
  iconKey: 'shield' | 'doctor' | 'lab' | 'card';
  title: string;
  text: string;
}

@Component({
  selector: 'app-guarantee',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './guarantee.component.html',
  styleUrl: './guarantee.component.scss'
})
export class GuaranteeComponent {
  readonly reasons: GuaranteeReason[] = [
    {
      iconKey: 'shield',
      title: '2 años de garantía escrita',
      text: 'Respaldamos cada procedimiento con seguimiento real para tu total tranquilidad.'
    },
    {
      iconKey: 'doctor',
      title: 'Especialistas por área',
      text: 'Tu caso es evaluado y tratado por el odontólogo especialista que corresponde.'
    },
    {
      iconKey: 'lab',
      title: 'Materiales certificados',
      text: 'Trabajamos con insumos odontológicos de alta durabilidad y bioseguridad estricta.'
    },
    {
      iconKey: 'card',
      title: 'Facilidades de pago',
      text: 'Planes flexibles y transparentes para que cuides tu salud bucal sin postergarla.'
    }
  ];
}