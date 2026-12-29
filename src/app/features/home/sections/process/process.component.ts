import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { PROCESS_STEPS } from '@core/data/clinic.data';

@Component({
  selector: 'app-process',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './process.component.html',
  styleUrl: './process.component.scss'
})
export class ProcessComponent {
  readonly steps = PROCESS_STEPS;

  // Índice del paso activo (0 = primer paso, 3 = cuarto paso)
  readonly activeStep = signal(0);

  // Paso actual seleccionado (con respaldo seguro por si la lista estuviera vacía)
  readonly currentStep = computed(() => this.steps[this.activeStep()] ?? this.steps[0]);

  // Porcentaje visual de la barra de progreso: 25%, 50%, 75% o 100%
  readonly progressPercent = computed(() =>
    this.steps.length ? ((this.activeStep() + 1) / this.steps.length) * 100 : 0
  );

  // Verdadero cuando el usuario llega al último paso
  readonly isLastStep = computed(() => this.activeStep() === this.steps.length - 1);

  /** Selecciona directamente un paso al hacer clic o tocar su tarjeta */
  selectStep(index: number): void {
    this.activeStep.set(index);
  }

  /** Retrocede al paso anterior sin bajar de 0 */
  prevStep(): void {
    this.activeStep.update((i) => Math.max(0, i - 1));
  }

  /** Avanza al siguiente paso sin pasarse del último */
  nextStep(): void {
    this.activeStep.update((i) => Math.min(this.steps.length - 1, i + 1));
  }
}