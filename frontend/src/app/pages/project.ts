import { DatePipe, ViewportScroller } from '@angular/common';
import { HttpClient, HttpErrorResponse, httpResource } from '@angular/common/http';
import {
  afterRenderEffect,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { form, FormField, FormRoot, maxLength, validate } from '@angular/forms/signals';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { CommentLink } from '../comment-link';
import { LikeButton } from '../like-button';
import { LoadState } from '../load-state';
import { Owner } from '../owner';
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
  protected readonly owner = inject(Owner);
  protected readonly ownerName = site.name.split(' ')[0];
  protected readonly approver = computed(() =>
    this.owner.isOwner() ? 'you' : `${this.ownerName} to approve it`,
  );

  // The last part of the address: /projects/dry-ride gives "dry-ride"
  readonly slug = input.required<string>();

  // Title, picture and likes come from the list. The text and the comments are loaded here.
  protected readonly project = computed(() =>
    this.store.projects().find((p) => p.slug === this.slug()),
  );
  protected readonly detail = httpResource<ProjectDetail>(
    () => `/api/projects/${encodeURIComponent(this.slug())}`,
  );

  private readonly heading = viewChild<ElementRef<HTMLElement>>('heading');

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

  protected async approve(comment: Comment) {
    await this.owner.approve(comment);
    this.showChanges();
  }

  protected async deleteComment(comment: Comment) {
    if (!confirm(`Delete the comment by ${comment.author}? This can't be undone.`)) return;
    await this.owner.deleteComment(comment);
    this.showChanges();
  }

  private showChanges() {
    this.detail.reload();
    // The button that was pressed is about to go, so the keyboard needs a new place
    this.heading()?.nativeElement.focus({ preventScroll: true });
  }

  private async send() {
    this.sent.set(false);
    this.problem.set('');
    try {
      const url = `/api/projects/${this.slug()}/comments`;
      const saved = await firstValueFrom(this.http.post<Comment>(url, this.draft()));
      this.detail.update((d) => d && { ...d, comments: [...d.comments, saved] });
      if (!saved.pending) this.store.list.reload();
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
