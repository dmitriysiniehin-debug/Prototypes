import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeatmapComponent } from './components/heatmap/heatmap.component';
import { PosthogService } from './services/posthog.service';
import { environment } from '../environments/environment';

@Component({
  selector: 'fvdr-root',
  standalone: true,
  imports: [RouterOutlet, HeatmapComponent],
  template: `
    <router-outlet />
    <fvdr-heatmap />
  `,
  styles: [`
    :host { display: block; }
  `],
})
export class AppComponent implements OnInit {
  private readonly posthogService = inject(PosthogService);

  ngOnInit(): void {
    this.posthogService.init(environment.posthogKey, {
      api_host: environment.posthogHost,
      ui_host: 'https://eu.posthog.com',
      person_profiles: 'identified_only',
      capture_pageview: false,
      capture_pageleave: true,
      autocapture: true,
      capture_exceptions: true,
    });
  }
}
