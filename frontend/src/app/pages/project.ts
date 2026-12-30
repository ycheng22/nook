import { DatePipe, ViewportScroller } from '@angular/common';
import { HttpClient, HttpErrorResponse, httpResource } from '@angular/common/http';
import {
  afterRenderEffect,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { form, FormField, FormRoot, maxLength, validate } from '@angular/forms/signals';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { CommentLink } from '../comment-link';
import { LikeButton } from '../like-button';
import { LoadState } from '../load-state';
import { ProjectStore } from '../project-store';
import { Comment, ProjectDetail } from '../projects';
import { site } from '../site';
import { Tags } from '../tags';
import { NotFoundPage } from './not-found';

const emptyComment = { author: '', body: '' };

@Component({
  selector: 'app-project',
  imports: [
    CommentLink,
    DatePipe,
    FormField,
    FormRoot,
    LikeButton,
    LoadState,
    NotFoundPage,
    RouterLink,
    Tags,
  ],
  templateUrl: './project.html',
})
export class ProjectPage {
  private readonly http = inject(HttpClient);
  protected readonly store = inject(ProjectStore);
  protected readonly owner = site.name.split(' ')[0];

  // The last part of the address: /projects/dry-ride gives "dry-ride"
  readonly slug = input.required<string>();

  // Title, picture and likes come from the list. The text and the comments are loaded here.
  protected readonly project = computed(() =>
    this.store.projects().find((p) => p.slug === this.slug()),
  );
  protected readonly detail = httpResource<ProjectDetail>(
    () => `/api/projects/${encodeURIComponent(this.slug())}`,
  );

  protected readonly sent = signal(false);
  protected readonly problem = signal('');
  private readonly draft = signal(emptyComment);
  protected readonly comment = form(
    this.draft,
    (path) => {
      validate(path.author, ({ value }) =>
        value().trim() ? undefined : { kind: 'required', message: 'Enter your name' },
      );
      maxLength(path.author, 40);
      validate(path.body, ({ value }) =>
        value().trim() ? undefined : { kind: 'required', message: 'Write a comment first' },
      );
      maxLength(path.body, 280);
    },
    {
      submission: {
        action: () => this.send(),
        onInvalid: (field) => field().errorSummary()[0]?.fieldTree().focusBoundControl(),
      },
    },
  );

  constructor() {
    const title = inject(Title);
    effect(() => {
      if (!this.store.list.hasValue()) return;
      title.setTitle(`${this.project()?.title ?? 'Page not found'} | ${site.name}`);
    });

    // A link to #comments arrives before the comments do, so jump once they are here
    const scroller = inject(ViewportScroller);
    const { fragment } = inject(ActivatedRoute).snapshot;
    const jump = afterRenderEffect(() => {
      if (!this.detail.hasValue() || !this.project()) return;
      if (fragment) scroller.scrollToAnchor(fragment);
      jump.destroy();
    });
  }

  private async send() {
    this.sent.set(false);
    this.problem.set('');
    try {
      const url = `/api/projects/${this.slug()}/comments`;
      const saved = await firstValueFrom(this.http.post<Comment>(url, this.draft()));
      this.detail.update((d) => d && { ...d, comments: [...d.comments, saved] });
      this.comment().reset(emptyComment);
      this.sent.set(true);
    } catch (error) {
      // 429 means too many comments, and the API explains which limit was reached
      const tooMany = error instanceof HttpErrorResponse && error.status === 429;
      this.problem.set(
        tooMany ? error.error.detail : "Your comment wasn't sent. Please try again.",
      );
    }
  }
}
