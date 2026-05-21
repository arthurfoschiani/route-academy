# RouteAcademy

**[➜ Ver rodando](https://route-academy.vercel.app/)**

Projeto Angular 18 criado para estudar e consolidar os principais recursos do **Angular Router** de forma prática. A ideia foi montar uma aplicação realista (uma plataforma de cursos online) em vez de um exemplo isolado, para ver como todas as peças se encaixam num contexto de verdade.

## O que está implementado

### Lazy Loading
Todos os módulos de funcionalidade são carregados sob demanda com `loadComponent` e `loadChildren`. Nenhum byte de uma rota protegida ou do painel admin chega ao browser antes de ser necessário.

### Preloading seletivo
Implementei uma `PreloadingStrategy` customizada (`SelectivePreloadStrategy`) que só faz preload das rotas marcadas com `data: { preload: true }`. O catálogo de cursos é pré-carregado com um delay de 2s após o carregamento inicial, tempo suficiente para não competir com o bundle principal.

### Guards
- **`authGuard`**, redireciona para `/login` preservando a URL original em `returnUrl`
- **`adminGuard`** (role guard), verifica se o usuário tem perfil admin; caso contrário, redireciona para o dashboard
- **`unsavedChangesGuard`**, protege a rota de perfil contra navegação acidental com alterações pendentes (implementado via interface `HasUnsavedChanges`)

### Resolvers
- **`courseResolver`**, busca o curso pelo slug antes de ativar o componente; redireciona para `/404` automaticamente se o curso não existir ou a requisição falhar
- **`profileResolver`**, pré-carrega os dados do perfil do usuário logado

### Rotas aninhadas
A área de cursos (`/courses/:slug/lessons/:lessonId`) e o painel admin (`/admin`, `/admin/users`, `/admin/analytics`) usam rotas filhas com layouts compartilhados.

### Title Strategy customizada
`AppTitleStrategy` extende `TitleStrategy` para formatar o título do browser como `"<Título da Rota> | RouteAcademy"` em todas as páginas, com fallback para o título padrão da aplicação.

### Breadcrumbs dinâmicos
`BreadcrumbService` escuta eventos `NavigationEnd` e reconstrói a trilha de navegação percorrendo a árvore de rotas ativadas, lendo `data.breadcrumb` de cada segmento.

### Extras do `provideRouter`
- `withComponentInputBinding()`, parâmetros de rota injetados diretamente como `@Input()`
- `withInMemoryScrolling()`, scroll restaurado ao topo em cada navegação, com suporte a anchor links
- `withViewTransitions()`, transições de página com a View Transitions API nativa do browser
- `withRouterConfig({ onSameUrlNavigation: 'reload', paramsInheritanceStrategy: 'always' })`

## Estrutura

```
src/app/
├── core/
│   ├── guards/         # authGuard, adminGuard, unsavedChangesGuard
│   ├── resolvers/      # courseResolver, profileResolver
│   ├── services/       # AuthService, CoursesService, BreadcrumbService
│   └── strategies/     # SelectivePreloadStrategy, AppTitleStrategy
├── features/
│   ├── auth/           # Login
│   ├── courses/        # Lista, detalhe e aula (rotas aninhadas)
│   ├── admin/          # Layout + home, usuários e analytics
│   ├── dashboard/
│   ├── profile/
│   └── settings/       # Rotas filhas: account, notifications, appearance, security
└── shared/
    ├── components/     # Navbar, Breadcrumbs, NotFound
    └── models/         # User, Course, Breadcrumb
```

## Como rodar

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

## Tecnologias

- Angular 18 (standalone components, functional guards/resolvers)
- TypeScript 5.5
- RxJS 7.8
- Angular Router, sem nenhuma biblioteca de roteamento externa
