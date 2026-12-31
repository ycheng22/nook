import { Component, inject, input, signal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, validate } from '@angular/forms/signals';
import { ProjectStore } from './project-store';

const empty = { author: '', body: '' };

@Component({
  selector: 'app-comment-form',
  imports: [FormField, FormRoot],
  templateUrl: './comment-form.html',
})
export class CommentForm {
  private readonly store = inject(ProjectStore);
  readonly slug = input.required<string>();

  private readonly draft = signal(empty);
  protected readonly comment = form(
    this.draft,
    (path) => {
      // Spaces alone do not count as an answer
      validate(path.author, ({ value }) =>
        value().trim() ? undefined : { kind: 'required', message: 'Enter your name' },
      );
      validate(path.body, ({ value }) =>
        value().trim() ? undefined : { kind: 'required', message: 'Write a comment first' },
      );
      maxLength(path.author, 40, { message: 'Keep your name within 40 characters' });
      maxLength(path.body, 280, { message: 'Keep your comment within 280 characters' });
    },
    { submission: { action: async () => this.send() } },
  );

  private send() {
    const { author, body } = this.draft();
    this.store.addComment(this.slug(), { author: author.trim(), body: body.trim() });
    this.comment().reset(empty);
  }
}
