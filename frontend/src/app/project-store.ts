import { computed, Service, signal } from '@angular/core';
import { Comment, projects } from './projects';

// The one place that holds the projects. Every page reads from here,
// so a new like shows up on the card, the project page and the total at once.
@Service()
export class ProjectStore {
  readonly projects = signal(projects);
  readonly totalLikes = computed(() => this.projects().reduce((sum, p) => sum + p.likes, 0));

  toggleLike(slug: string) {
    this.projects.update((all) =>
      all.map((p) =>
        p.slug === slug ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p,
      ),
    );
  }

  addComment(slug: string, comment: Comment) {
    this.projects.update((all) =>
      all.map((p) => (p.slug === slug ? { ...p, comments: [...p.comments, comment] } : p)),
    );
  }
}
