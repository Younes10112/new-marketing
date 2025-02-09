import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { appRoutes } from './app.routes';

import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { definePreset } from '@primeng/themes';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import { LoadingInterceptor } from './core/interceptor/loading.interceptor';

export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}


const httpLoaderFactory: (http: HttpClient) => TranslateHttpLoader = (http: HttpClient) =>
  new TranslateHttpLoader(http, './i18n/', '.json');
// withInterceptorsFromDi()
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(appRoutes),
    provideHttpClient(withInterceptorsFromDi()),
    {provide: HTTP_INTERCEPTORS, useClass: LoadingInterceptor, multi: true},
    provideAnimationsAsync(),
    providePrimeNG({theme:{preset : Aura,options: { darkModeSelector: '.app-dark' }}}),
    importProvidersFrom(
      TranslateModule.forRoot({
        defaultLanguage:'ar',
        loader: {
          provide: TranslateLoader,
          useFactory: httpLoaderFactory,
          deps: [HttpClient],
        }
    })
    ),
    // providePrimeNG({ theme: { preset: definePreset(Aura,{
    //   semantic: {
    //     colorScheme: {
    //         light: {
    //             surface: {
    //                 0: '#ffffff',
    //                 50: '{zinc.50}',
    //                 100: '{zinc.100}',
    //                 200: '{zinc.200}',
    //                 300: '{zinc.300}',
    //                 400: '{zinc.400}',
    //                 500: '{zinc.500}',
    //                 600: '{zinc.600}',
    //                 700: '{zinc.700}',
    //                 800: '{zinc.800}',
    //                 900: '{zinc.900}',
    //                 950: '{zinc.950}'
    //             }
    //         },
    //         dark: {
    //             surface: {
    //                 0: '#ffffff',
    //                 50: '{slate.50}',
    //                 100: '{slate.100}',
    //                 200: '{slate.200}',
    //                 300: '{slate.300}',
    //                 400: '{slate.400}',
    //                 500: '{slate.500}',
    //                 600: '{slate.600}',
    //                 700: '{slate.700}',
    //                 800: '{slate.800}',
    //                 900: '{slate.900}',
    //                 950: '{slate.950}'
    //             }
    //         }
    //     }
    // }
    // }) ,
    //  } })
    // options: { darkModeSelector: '.app-dark' }
  ]
};
