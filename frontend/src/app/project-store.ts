import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Notice } from './notice';
import { Likes, Pin, Project } from './projects';

// The one place that holds the project list. Every page reads from here,
// so a new like shows up in the card, the bar and the total at once.
@Service()
export class ProjectStore {
  private readonly http = inject(HttpClient);
  private readonly notice = inject(Notice);

  readonly list = httpResource<Project[]>(() => '/api/projects');
  readonly projects = computed(() => (this.list.hasValue() ? this.list.value() : []));
  // The one pinned first comes first
  readonly pinned = computed(() =>
    this.projects()
      .filter((p) => p.pinned_at)
      .sort((a, b) => Date.parse(a.pinned_at!) - Date.parse(b.pinned_at!)),
  );

  async toggleLike(project: Project) {
    const { slug, title, likes, liked } = project;
    // Change the number right away, then let the server confirm it
    this.change(slug, { liked: !liked, likes: likes + (liked ? -1 : 1) });
    try {
      const url = `/api/projects/${slug}/like`;
      const request = liked ? this.http.delete<Likes>(url) : this.http.put<Likes>(url, null);
      this.change(slug, await firstValueFrom(request));
    } catch {
      this.change(slug, { liked, likes });
      this.notice.show(`Your like for ${title} wasn't saved. Please try again.`);
    }
  }

  // The card keeps its place in the list, only the button changes
  setPin(slug: string, pin: Pin) {
    this.change(slug, pin);
  }

  private change(slug: string, news: Partial<Project>) {
    this.list.update((all) => all?.map((p) => (p.slug === slug ? { ...p, ...news } : p)));
  }
}
