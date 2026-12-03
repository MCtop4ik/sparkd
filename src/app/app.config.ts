import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideFlowbiteThemeConfig } from 'flowbite-angular/theme-toggle';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(),
    // provideFlowbiteThemeConfig({
    //   type: { type: 'attr', name: 'data-theme' },
    // }),
  ]
};
