import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon';
import { ProjectStore } from '../project-store';
import { site } from '../site';

@Component({
  selector: 'app-home',
  imports: [Icon, RouterLink],
  templateUrl: './home.html',
})
export class HomePage {
  protected readonly site = site;
  protected readonly store = inject(ProjectStore);
}
