import { httpResource } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly health = httpResource<{ status: string; environment: string }>(
    () => '/api/health',
  );
  protected readonly me = httpResource<{ user: string | null; is_owner: boolean }>(
    () => '/api/me',
  );
}
