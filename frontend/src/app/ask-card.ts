import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ProjectStore } from './project-store';
import { Answer } from './projects';
import { site } from './site';

// Answers questions about the projects. The homepage only shows it when the API has an AI key.
@Component({
  selector: 'app-ask-card',
  imports: [RouterLink],
  templateUrl: './ask-card.html',
  host: { class: 'flex flex-col rounded-[20px] bg-white p-4 shadow-lift' },
})
export class AskCard {
  private readonly http = inject(HttpClient);
  private readonly store = inject(ProjectStore);
  protected readonly site = site;
  protected readonly ownerName = site.name.split(' ')[0];

  protected readonly question = signal('');
  protected readonly answer = signal<Answer | undefined>(undefined);
  protected readonly problem = signal('');
  protected readonly source = computed(() =>
    this.store.projects().find((p) => p.slug === this.answer()?.project),
  );

  protected async ask(text: string) {
    const question = text.trim();
    const waiting = this.question() && !this.answer() && !this.problem();
    if (!question || waiting) return;
    this.question.set(question);
    this.answer.set(undefined);
    this.problem.set('');
    try {
      this.answer.set(await firstValueFrom(this.http.post<Answer>('/api/ask', { question })));
    } catch (error) {
      // The API explains why, for example that today's questions are used up
      const explained = error instanceof HttpErrorResponse && [429, 503].includes(error.status);
      const detail = explained && error.error?.detail;
      this.problem.set(detail || "Your question wasn't sent. Please try again.");
    }
  }
}
