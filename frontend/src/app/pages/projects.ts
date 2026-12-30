import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommentLink } from '../comment-link';
import { Icon } from '../icon';
import { LikeButton } from '../like-button';
import { LoadState } from '../load-state';
import { ProjectStore } from '../project-store';
import { Tags } from '../tags';

@Component({
  selector: 'app-projects',
  imports: [CommentLink, Icon, LikeButton, LoadState, RouterLink, Tags],
  templateUrl: './projects.html',
})
export class ProjectsPage {
  protected readonly store = inject(ProjectStore);
  protected readonly projects = this.store.projects;

  // One row for each project, most liked first
  protected readonly rows = computed(() => {
    const most = Math.max(1, ...this.projects().map((p) => p.likes));
    return this.projects()
      .map((p) => ({ ...p, width: (p.likes / most) * 100 }))
      .sort((a, b) => b.likes - a.likes);
  });

  protected readonly stats = computed(() => [
    { label: 'Projects', icon: 'grid' as const, value: this.rows().length },
    { label: 'Likes', icon: 'heart' as const, value: sum(this.rows().map((r) => r.likes)) },
    {
      label: 'Comments',
      icon: 'comment' as const,
      value: sum(this.rows().map((r) => r.comment_count)),
    },
  ]);
}

function sum(numbers: number[]) {
  return numbers.reduce((total, n) => total + n, 0);
}
