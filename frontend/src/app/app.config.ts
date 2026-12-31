import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Passes the slug in the address to the page as an input
      withComponentInputBinding(),
      // Opens each page at the top
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    ),
  ],
};
