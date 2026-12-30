import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Project } from './projects';

// The one place that holds the project list. Every page reads from here,
// so a new like shows up in the card, the bar and the total at once.
@Service()
export class ProjectStore {
  private readonly http = inject(HttpClient);

  readonly list = httpResource<Project[]>(() => '/api/projects');
  readonly projects = computed(() => (this.list.hasValue() ? this.list.value() : []));
  readonly pinned = computed(() => this.projects().filter((p) => p.pinned));

  // A short message at the bottom of the screen
  readonly notice = signal('');

  async toggleLike(project: Project) {
    const { slug, title, likes, liked } = project;
    // Change the number right away, then let the server confirm it
    this.setLikes(slug, { liked: !liked, likes: likes + (liked ? -1 : 1) });
    try {
      const url = `/api/projects/${slug}/like`;
      const request = liked ? this.http.delete<Likes>(url) : this.http.put<Likes>(url, null);
      this.setLikes(slug, await firstValueFrom(request));
    } catch {
      this.setLikes(slug, { liked, likes });
      this.notice.set(`Your like for ${title} wasn't saved. Please try again.`);
      setTimeout(() => this.notice.set(''), 6000);
    }
  }

  private setLikes(slug: string, likes: Likes) {
    this.list.update((all) => all?.map((p) => (p.slug === slug ? { ...p, ...likes } : p)));
  }
}

type Likes = Pick<Project, 'likes' | 'liked'>;
