import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ProjectStore } from './project-store';
import { Answer } from './projects';

// Answers questions about the projects. The homepage only shows it when the API has a key.
@Component({
  selector: 'app-ask-card',
  imports: [RouterLink],
  templateUrl: './ask-card.html',
})
export class AskCard {
  private readonly http = inject(HttpClient);
  private readonly store = inject(ProjectStore);

  protected readonly waiting = signal(false);
  protected readonly answer = signal<Answer | undefined>(undefined);
  protected readonly problem = signal('');
  protected readonly source = computed(() =>
    this.store.projects().find((p) => p.slug === this.answer()?.project),
  );

  protected async ask(text: string) {
    const question = text.trim();
    if (!question || this.waiting()) return;
    this.waiting.set(true);
    this.answer.set(undefined);
    this.problem.set('');
    try {
      this.answer.set(await firstValueFrom(this.http.post<Answer>('/api/ask', { question })));
    } catch (error) {
      // The API explains why, for example that today's questions are used up
      const explained = error instanceof HttpErrorResponse && [429, 503].includes(error.status);
      this.problem.set(
        explained ? error.error.detail : "Your question wasn't sent. Please try again.",
      );
    }
    this.waiting.set(false);
  }
}
