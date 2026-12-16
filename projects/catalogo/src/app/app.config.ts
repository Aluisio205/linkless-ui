import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideLinklessUi } from '@linkless/ui';
import { idiomaDoCatalogo } from './preferencias';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter([]),
    provideLinklessUi({ idioma: idiomaDoCatalogo })
  ]
};
