import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, validate } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { CommentLink } from '../comment-link';
import { LikeButton } from '../like-button';
import { ProjectStore } from '../project-store';
import { site } from '../site';
import { Tags } from '../tags';
import { NotFoundPage } from './not-found';

const emptyComment = { author: '', body: '' };

@Component({
  selector: 'app-project',
  imports: [CommentLink, DatePipe, FormField, FormRoot, LikeButton, NotFoundPage, RouterLink, Tags],
  templateUrl: './project.html',
})
export class ProjectPage {
  private readonly store = inject(ProjectStore);
  protected readonly site = site;

  // The last part of the address: /projects/dry-ride gives "dry-ride"
  readonly slug = input.required<string>();
  protected readonly project = computed(() => this.store.find(this.slug()));

  protected readonly sent = signal(false);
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
        action: async () => {
          const { author, body } = this.draft();
          this.store.addComment(this.slug(), author.trim(), body.trim());
          this.comment().reset(emptyComment);
          this.sent.set(true);
        },
        onInvalid: (field) => field().errorSummary()[0]?.fieldTree().focusBoundControl(),
      },
    },
  );
}
