import { httpResource } from '@angular/common/http';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AskCard } from '../ask-card';
import { Icon } from '../icon';
import { LoadState } from '../load-state';
import { ProjectStore } from '../project-store';
import { site } from '../site';

@Component({
  selector: 'app-home',
  imports: [AskCard, Icon, LoadState, RouterLink],
  templateUrl: './home.html',
})
export class HomePage {
  protected readonly site = site;
  protected readonly store = inject(ProjectStore);

  private readonly ask = httpResource<{ available: boolean }>(() => '/api/ask');
  protected readonly canAsk = computed(() => this.ask.hasValue() && this.ask.value().available);
}
