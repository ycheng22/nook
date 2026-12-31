import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Likes, Project } from './projects';

// The one place that holds the projects. Every page reads from here,
// so a new like shows up on the card, the project page and the total at once.
@Service()
export class ProjectStore {
  private readonly http = inject(HttpClient);

  readonly list = httpResource<Project[]>(() => '/api/projects');
  readonly projects = computed(() => (this.list.hasValue() ? this.list.value() : []));
  readonly totalLikes = computed(() => this.projects().reduce((sum, p) => sum + p.likes, 0));
  readonly problem = signal('');

  async toggleLike({ slug, title, liked }: Project) {
    const url = `/api/projects/${slug}/like`;
    const request = liked ? this.http.delete<Likes>(url) : this.http.put<Likes>(url, null);
    this.problem.set('');
    try {
      const saved = await firstValueFrom(request);
      this.list.update((all) => all?.map((p) => (p.slug === slug ? { ...p, ...saved } : p)));
    } catch {
      this.problem.set(`Your like for ${title} wasn't saved. Please try again.`);
    }
  }
}
