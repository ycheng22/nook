import { HttpClient, HttpErrorResponse, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { Notice } from './notice';
import { ProjectStore } from './project-store';
import { Comment, Me, Pin, Project, WaitingComment } from './projects';

// Who is signed in, and what the owner can do. Hiding a button protects nothing:
// the API checks who is asking every time.
@Service()
export class Owner {
  private readonly http = inject(HttpClient);
  private readonly store = inject(ProjectStore);
  private readonly notice = inject(Notice);

  private readonly me = httpResource<Me>(() => '/api/me');
  readonly user = computed(() => (this.me.hasValue() ? this.me.value().user : null));
  readonly isOwner = computed(() => this.me.hasValue() && this.me.value().is_owner);

  private readonly pending = httpResource<WaitingComment[]>(() =>
    this.isOwner() ? '/api/comments/pending' : undefined,
  );
  readonly waiting = computed(() => (this.pending.hasValue() ? this.pending.value() : []));

  async togglePin({ slug, title, pinned_at }: Project) {
    const url = `/api/projects/${slug}/pin`;
    const request = pinned_at ? this.http.delete<Pin>(url) : this.http.put<Pin>(url, null);
    const done = pinned_at ? `${title} unpinned` : `${title} pinned. It now shows on the homepage.`;
    const pin = await this.send(request, done);
    if (pin) this.store.setPin(slug, pin);
  }

  async approve(comment: Comment) {
    const request = this.http.put(`/api/comments/${comment.id}/approval`, null);
    await this.send(request, 'Comment approved. Everyone can see it now.');
    this.reload();
  }

  async deleteComment(comment: Comment) {
    await this.send(this.http.delete(`/api/comments/${comment.id}`), 'Comment deleted');
    this.reload();
  }

  async signOut() {
    try {
      await firstValueFrom(this.http.post('/api/auth/logout', null));
      // Start again, so nothing that only the owner may see stays on the screen
      location.reload();
    } catch {
      this.notice.show("You weren't signed out. Please try again.");
    }
  }

  // The numbers on every page can be different now
  private reload() {
    this.store.list.reload();
    this.pending.reload();
  }

  private async send<T>(request: Observable<T>, done: string) {
    try {
      const answer = await firstValueFrom(request);
      this.notice.show(done);
      return answer;
    } catch (error) {
      // The API explains a no, for example that three projects are already pinned
      const isNo =
        error instanceof HttpErrorResponse && [401, 403, 404, 409].includes(error.status);
      // Signed out in the meantime? Then the buttons have to go too
      this.me.reload();
      this.notice.show(isNo ? error.error.detail : "That didn't work. Please try again.");
      return undefined;
    }
  }
}
