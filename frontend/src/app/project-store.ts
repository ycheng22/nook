import { computed, Service, signal } from '@angular/core';
import { Project, sampleProjects } from './projects';

// The one place that holds the projects. Every page reads from here,
// so a new like shows up in the card, the bar and the total at once.
@Service()
export class ProjectStore {
  private readonly all = signal(sampleProjects);

  readonly projects = computed(() => [
    ...this.all().filter((p) => p.pinned),
    ...this.all().filter((p) => !p.pinned),
  ]);
  readonly pinned = computed(() => this.all().filter((p) => p.pinned));

  find(slug: string) {
    return this.all().find((p) => p.slug === slug);
  }

  toggleLike(slug: string) {
    this.update(slug, (p) => ({
      ...p,
      liked: !p.liked,
      likes: p.likes + (p.liked ? -1 : 1),
    }));
  }

  addComment(slug: string, author: string, body: string) {
    const now = new Date();
    const comment = {
      id: now.getTime(),
      author,
      body,
      postedOn: now.toISOString(),
      pending: true,
    };
    this.update(slug, (p) => ({ ...p, comments: [...p.comments, comment] }));
  }

  private update(slug: string, change: (project: Project) => Project) {
    this.all.update((all) => all.map((p) => (p.slug === slug ? change(p) : p)));
  }
}

export function commentCount(project: Project) {
  return project.comments.filter((c) => !c.pending).length;
}
