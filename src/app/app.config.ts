import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withPreloading,
  withRouterConfig,
  withViewTransitions,
  TitleStrategy,
} from '@angular/router';

import { routes } from './app.routes';
import { SelectivePreloadStrategy } from './core/strategies/selective-preload.strategy';
import { AppTitleStrategy } from './core/strategies/app-title.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),

    provideRouter(
      routes,

      // Injeta parâmetros de rota como @Input() nos componentes
      withComponentInputBinding(),

      // Restaura a posição do scroll ao navegar
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      }),

      // Preloading strategy seletiva (só rotas com data: { preload: true })
      withPreloading(SelectivePreloadStrategy),

      // View Transitions API (animações nativas do browser)
      withViewTransitions(),

      // Configurações extras do router
      withRouterConfig({
        onSameUrlNavigation: 'reload',
        paramsInheritanceStrategy: 'always',
      }),

      // Descomente para ver o log de navegação no console:
      // withDebugTracing(),
    ),

    // TitleStrategy customizada: "<Título da Rota> | RouteAcademy"
    { provide: TitleStrategy, useClass: AppTitleStrategy },
  ],
};
