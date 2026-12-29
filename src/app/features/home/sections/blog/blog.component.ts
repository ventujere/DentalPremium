import { DatePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { POSTS } from '@core/data/posts.data';
import { CLINIC } from '@core/config/clinic.config';
import { Network } from '@core/models/clinic.models';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [DatePipe, SectionHeadingComponent, RevealDirective],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss'
})
export class BlogComponent {
  readonly clinic = CLINIC;
  readonly networks: { id: Network | 'all'; label: string }[] = [
    { id: 'all', label: 'Todas' }, { id: 'instagram', label: 'Instagram' },
    { id: 'facebook', label: 'Facebook' }, { id: 'tiktok', label: 'TikTok' }
  ];
  readonly filter = signal<Network | 'all'>('all');
  readonly posts = computed(() => {
    const list = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
    return this.filter() === 'all' ? list : list.filter((p) => p.network === this.filter());
  });
  readonly featured = computed(() => this.posts()[0]);
  readonly rest = computed(() => this.posts().slice(1));

  label(n: Network): string { return this.networks.find((x) => x.id === n)?.label ?? n; }
}
