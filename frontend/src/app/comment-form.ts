import { HttpClient } from '@angular/common/http';
import { Component, inject, input, output, signal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, validate } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';

const empty = { author: '', body: '' };

@Component({
  selector: 'app-comment-form',
  imports: [FormField, FormRoot],
  templateUrl: './comment-form.html',
})
export class CommentForm {
  private readonly http = inject(HttpClient);
  readonly slug = input.required<string>();
  // Tells the page that there is a new comment
  readonly sent = output();

  protected readonly problem = signal('');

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
    { submission: { action: () => this.send() } },
  );

  private async send() {
    const url = `/api/projects/${this.slug()}/comments`;
    this.problem.set('');
    try {
      await firstValueFrom(this.http.post(url, this.draft()));
      this.comment().reset(empty);
      this.sent.emit();
    } catch {
      this.problem.set("Your comment wasn't sent. Please try again.");
    }
  }
}
