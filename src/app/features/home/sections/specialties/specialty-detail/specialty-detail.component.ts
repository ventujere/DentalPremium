import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { SPECIALTIES } from '@core/data/clinic.data';
import { SPECIALTY_DETAILS } from '@core/data/specialty-details.data';
import { BookingSelectionService } from '@core/services/booking-selection.service';
import { InteractiveOption, SpecialtyDetailData } from '@core/models/clinic.models';

@Component({
  selector: 'app-specialty-detail',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './specialty-detail.component.html',
  styleUrl: './specialty-detail.component.scss'
})
export class SpecialtyDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private selection = inject(BookingSelectionService);

  // Escucha el parámetro :id de la URL de forma reactiva
  private params = toSignal(this.route.paramMap);

  readonly specialty = computed(() => {
    const id = this.params()?.get('id') ?? '';
    return SPECIALTIES.find((s) => s.id === id) ?? SPECIALTIES[0];
  });

  // Si la especialidad aún no tiene ficha personalizada en SPECIALTY_DETAILS, genera una automática
  readonly detail = computed<SpecialtyDetailData>(() => {
    const spec = this.specialty();
    const custom = SPECIALTY_DETAILS[spec.id];
    if (custom) return custom;

    return {
      id: spec.id,
      tagline: spec.summary,
      fullDescription: spec.details ?? spec.summary,
      benefits: [
        'Atención realizada por odontólogos especialistas en el área.',
        'Materiales certificados y protocolos estrictos de bioseguridad.',
        '2 años de garantía escrita y facilidades de pago.',
        'Seguimiento continuo para asegurar resultados duraderos.'
      ],
      procedure: [
        { title: '1. Diagnóstico personalizado', description: 'Evaluamos tu salud bucal y resolvemos todas tus dudas.' },
        { title: '2. Plan de acción claro', description: 'Definimos etapas, tiempos y presupuesto transparente.' },
        { title: '3. Ejecución y control', description: 'Realizamos el procedimiento con seguimiento posterior.' }
      ],
      interactiveMode: 'guide',
      interactiveTitle: 'Explora qué opción se adapta mejor a ti',
      interactiveSubtitle: 'Selecciona el tratamiento que más te interesa para ver una recomendación rápida.',
      guideOptions: spec.treatments.slice(0, 3).map((t) => ({
        label: t.name,
        resultTitle: t.name,
        resultText: t.description,
        estimatedVisits: 'Según evaluación clínica'
      }))
    };
  });

  // --- Estado interactivo 1: Deslizador de Estética (0 a 100) ---
  readonly sliderValue = signal(55);
  onSliderInput(event: Event): void {
    this.sliderValue.set(Number((event.target as HTMLInputElement).value));
  }

  // --- Estado interactivo 2: Probador de Ortodoncia ---
  readonly bracketTypes = [
    { id: 'metal', label: 'Metálicos', note: 'Alta resistencia y excelente precisión en todo tipo de mordida.' },
    { id: 'ceramic', label: 'Cerámicos', note: 'Color similar al diente natural: mucho más discretos al hablar.' },
    { id: 'aesthetic', label: 'Estéticos', note: 'Máxima discreción visual con materiales translúcidos.' }
  ];
  readonly bandColors = [
    { name: 'Celeste Dental', hex: '#0BA7C9' },
    { name: 'Verde Menta', hex: '#2BB673' },
    { name: 'Transparente', hex: '#E2EDF2' },
    { name: 'Azul Marino', hex: '#144B6E' },
    { name: 'Coral', hex: '#F06A6A' }
  ];
  readonly selectedBracket = signal(this.bracketTypes[0]);
  readonly selectedBand = signal(this.bandColors[0]);

  // --- Estado interactivo 3: Asistente de casos ---
  readonly selectedOptionIndex = signal(0);
  readonly activeGuideOption = computed<InteractiveOption | null>(() => {
    const opts = this.detail().guideOptions;
    if (!opts?.length) return null;
    return opts[this.selectedOptionIndex()] ?? opts[0];
  });

  bookNow(): void {
    this.selection.pick({ specialtyId: this.specialty().id });
    this.router.navigate(['/contacto']);
  }
}