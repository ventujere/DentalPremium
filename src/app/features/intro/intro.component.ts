import { Component, HostListener, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { FloatingTeethComponent } from '@shared/components/floating-teeth/floating-teeth.component';
import { ToothIconComponent } from '@shared/components/tooth-icon/tooth-icon.component';
import { IntroService } from '@core/services/intro.service';
import { ORTHO_STORIES, STORY_CHAPTERS } from '@core/data/intro.data';
import { CLINIC } from '@core/config/clinic.config';
import { OrthoStory, StoryChapter } from '@core/models/clinic.models';

type Scene =
  | { type: 'brand'; ms: number }
  | { type: 'story'; ms: number; chapter: StoryChapter }
  | { type: 'ortho'; ms: number; story: OrthoStory }
  | { type: 'finale'; ms: number };

/**
 * Animación de entrada: marca → historia de la clínica → testimonios de ortodoncia → inicio.
 * Clic / Enter avanzan; Esc u "Omitir" salta directo al inicio.
 */
@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [FloatingTeethComponent, ToothIconComponent],
  templateUrl: './intro.component.html',
  styleUrl: './intro.component.scss'
})
export class IntroComponent implements OnInit, OnDestroy {
  private intro = inject(IntroService);
  private doc = inject(DOCUMENT);

  readonly clinic = CLINIC;
  readonly scenes: Scene[] = [
    { type: 'brand', ms: 3400 },
    ...STORY_CHAPTERS.map((chapter): Scene => ({ type: 'story', ms: 5200, chapter })),
    ...ORTHO_STORIES.map((story): Scene => ({ type: 'ortho', ms: 5800, story })),
    { type: 'finale', ms: 3000 }
  ];
  readonly current = signal(0);
  readonly leaving = signal(false);
  readonly scene = computed(() => this.scenes[this.current()]);
  readonly crooked = [
    { r: '-24deg', y: '16px' }, { r: '14deg', y: '-10px' }, { r: '-9deg', y: '20px' },
    { r: '20deg', y: '-6px' }, { r: '-17deg', y: '14px' }, { r: '11deg', y: '-12px' }
  ];

  private timer?: ReturnType<typeof setTimeout>;
  private exitTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.doc.body.classList.add('intro-open');
    window.scrollTo(0, 0);
    this.schedule();
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
    clearTimeout(this.exitTimer);
    this.doc.body.classList.remove('intro-open');
  }

  next(): void {
    if (this.leaving()) return;
    if (this.current() >= this.scenes.length - 1) { this.finish(); return; }
    this.current.update((i) => i + 1);
    this.schedule();
  }

  finish(): void {
    if (this.leaving()) return;
    clearTimeout(this.timer);
    this.leaving.set(true);
    this.exitTimer = setTimeout(() => this.intro.close(), 950);
  }

  private schedule(): void {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.next(), this.scene().ms);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') this.finish();
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); this.next(); }
  }
}
