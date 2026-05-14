import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Course, Lesson } from '../../shared/models/course.model';

const MOCK_LESSONS: Record<string, Lesson[]> = {
  'routing-fundamentals': [
    { id: 'l1', courseId: 'routing-fundamentals', order: 1, title: 'Introdução ao Router Module', duration: '12min', description: 'Entenda o que é o Angular Router e por que ele é fundamental.', videoUrl: '#', completed: true },
    { id: 'l2', courseId: 'routing-fundamentals', order: 2, title: 'Configurando suas primeiras rotas', duration: '18min', description: 'Aprenda a declarar rotas e usar o RouterOutlet.', videoUrl: '#', completed: true },
    { id: 'l3', courseId: 'routing-fundamentals', order: 3, title: 'RouterLink e navegação programática', duration: '15min', description: 'Navegue com templates e com o serviço Router.', videoUrl: '#', completed: false },
    { id: 'l4', courseId: 'routing-fundamentals', order: 4, title: 'Parâmetros de rota e QueryParams', duration: '20min', description: 'Passe dados dinâmicos pelas URLs.', videoUrl: '#', completed: false },
    { id: 'l5', courseId: 'routing-fundamentals', order: 5, title: 'Route Guards: proteção de rotas', duration: '25min', description: 'CanActivate, CanDeactivate e guards funcionais.', videoUrl: '#', completed: false },
    { id: 'l6', courseId: 'routing-fundamentals', order: 6, title: 'Lazy Loading com loadComponent', duration: '22min', description: 'Divida seu bundle e carregue módulos sob demanda.', videoUrl: '#', completed: false },
  ],
  'rxjs-mastery': [
    { id: 'r1', courseId: 'rxjs-mastery', order: 1, title: 'Observables e Subjects', duration: '20min', description: 'A base do RxJS.', videoUrl: '#', completed: true },
    { id: 'r2', courseId: 'rxjs-mastery', order: 2, title: 'Operators essenciais', duration: '30min', description: 'map, filter, switchMap, mergeMap e mais.', videoUrl: '#', completed: false },
    { id: 'r3', courseId: 'rxjs-mastery', order: 3, title: 'Gerenciamento de estado com BehaviorSubject', duration: '25min', description: 'Construa stores simples com RxJS.', videoUrl: '#', completed: false },
  ],
  'angular-signals': [
    { id: 's1', courseId: 'angular-signals', order: 1, title: 'O que são Signals?', duration: '15min', description: 'Reatividade de nova geração no Angular.', videoUrl: '#', completed: false },
    { id: 's2', courseId: 'angular-signals', order: 2, title: 'computed e effect', duration: '18min', description: 'Derivando estado e gerando efeitos colaterais.', videoUrl: '#', completed: false },
    { id: 's3', courseId: 'angular-signals', order: 3, title: 'Interop com RxJS', duration: '22min', description: 'toSignal, toObservable e estratégias de migração.', videoUrl: '#', completed: false },
  ],
};

const MOCK_COURSES: Course[] = [
  {
    id: 'routing-fundamentals',
    slug: 'routing-fundamentals',
    title: 'Angular Routing: Do Zero ao Expert',
    description: 'Domine completamente o sistema de rotas do Angular 18.',
    longDescription: 'Um curso completo sobre roteamento no Angular 18. Você aprenderá desde conceitos básicos até técnicas avançadas como lazy loading, guards funcionais, resolvers, preloading strategies e muito mais. Tudo com exemplos práticos e reais.',
    instructor: 'Arthur Foschiani',
    instructorAvatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Arthur',
    level: 'intermediate',
    category: 'routing',
    duration: '4h 30min',
    lessonsCount: 6,
    studentsCount: 1842,
    rating: 4.9,
    tags: ['Angular 18', 'Routing', 'Guards', 'Lazy Loading'],
    thumbnail: 'routing',
    price: 0,
    enrolled: true,
    progress: 33,
    lessons: MOCK_LESSONS['routing-fundamentals'],
    createdAt: '2024-01-10',
  },
  {
    id: 'rxjs-mastery',
    slug: 'rxjs-mastery',
    title: 'RxJS Mastery: Programação Reativa',
    description: 'Domine RxJS e construa aplicações reativas de alta performance.',
    longDescription: 'Aprenda RxJS do zero ao avançado. Operators, Subjects, estratégias de gerenciamento de estado e integração com Angular. O curso mais completo de RxJS em português.',
    instructor: 'Carlos Mendes',
    instructorAvatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Carlos',
    level: 'advanced',
    category: 'rxjs',
    duration: '6h 15min',
    lessonsCount: 3,
    studentsCount: 3210,
    rating: 4.8,
    tags: ['RxJS', 'Reatividade', 'Observables', 'Angular'],
    thumbnail: 'rxjs',
    price: 97,
    enrolled: true,
    progress: 33,
    lessons: MOCK_LESSONS['rxjs-mastery'],
    createdAt: '2024-02-20',
  },
  {
    id: 'angular-signals',
    slug: 'angular-signals',
    title: 'Angular Signals: Nova Era da Reatividade',
    description: 'Signals, computed e effects — a revolução do Angular 17+.',
    longDescription: 'Os Signals chegaram para transformar a forma como gerenciamos estado no Angular. Neste curso você aprenderá tudo sobre a nova API de reatividade e como migrar sua aplicação.',
    instructor: 'Fernanda Lima',
    instructorAvatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Fernanda',
    level: 'intermediate',
    category: 'state',
    duration: '3h 45min',
    lessonsCount: 3,
    studentsCount: 2567,
    rating: 4.9,
    tags: ['Signals', 'Angular 17+', 'Reatividade'],
    thumbnail: 'signals',
    price: 79,
    enrolled: false,
    progress: 0,
    lessons: MOCK_LESSONS['angular-signals'],
    createdAt: '2024-03-05',
  },
  {
    id: 'performance-web',
    slug: 'performance-web',
    title: 'Performance Angular: Apps Ultra-Rápidos',
    description: 'Técnicas avançadas para apps Angular blazing fast.',
    longDescription: 'Core Web Vitals, Change Detection Strategy, OnPush, TrackBy, Virtual Scrolling, SSR e muito mais. Tudo para deixar sua aplicação voar.',
    instructor: 'Paulo Rodrigues',
    instructorAvatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Paulo',
    level: 'advanced',
    category: 'performance',
    duration: '5h 00min',
    lessonsCount: 8,
    studentsCount: 1123,
    rating: 4.7,
    tags: ['Performance', 'OnPush', 'SSR', 'Web Vitals'],
    thumbnail: 'performance',
    price: 127,
    enrolled: false,
    progress: 0,
    createdAt: '2024-04-01',
  },
  {
    id: 'angular-forms',
    slug: 'angular-forms',
    title: 'Angular Forms: Reactive e Template',
    description: 'Formulários complexos com validações customizadas.',
    longDescription: 'Do FormControl ao FormArray, aprenda a construir formulários profissionais, com validações síncronas e assíncronas, formulários dinâmicos e muito mais.',
    instructor: 'Maria Santos',
    instructorAvatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Maria',
    level: 'beginner',
    category: 'forms',
    duration: '4h 20min',
    lessonsCount: 10,
    studentsCount: 4890,
    rating: 4.6,
    tags: ['Forms', 'Reactive Forms', 'Validação'],
    thumbnail: 'forms',
    price: 0,
    enrolled: false,
    progress: 0,
    createdAt: '2024-05-15',
  },
  {
    id: 'angular-testing',
    slug: 'angular-testing',
    title: 'Angular Testing: Unit e E2E',
    description: 'Escreva testes confiáveis com Jest, Karma e Cypress.',
    longDescription: 'Aprenda a testar componentes, services, pipes e rotas. Unit tests, integration tests e end-to-end com Cypress. Coverage 100% de forma prática.',
    instructor: 'Rafael Costa',
    instructorAvatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rafael',
    level: 'intermediate',
    category: 'testing',
    duration: '5h 30min',
    lessonsCount: 12,
    studentsCount: 987,
    rating: 4.8,
    tags: ['Testing', 'Jest', 'Cypress', 'TDD'],
    thumbnail: 'testing',
    price: 97,
    enrolled: false,
    progress: 0,
    createdAt: '2024-06-01',
  },
];

@Injectable({ providedIn: 'root' })
export class CoursesService {
  getAll(): Observable<Course[]> {
    return of(MOCK_COURSES).pipe(delay(300));
  }

  getBySlug(slug: string): Observable<Course | undefined> {
    const course = MOCK_COURSES.find(c => c.slug === slug);
    return of(course).pipe(delay(400));
  }

  getLessonById(courseSlug: string, lessonId: string): Observable<Lesson | undefined> {
    const course = MOCK_COURSES.find(c => c.slug === courseSlug);
    const lesson = course?.lessons?.find(l => l.id === lessonId);
    return of(lesson).pipe(delay(200));
  }

  getEnrolled(): Observable<Course[]> {
    return of(MOCK_COURSES.filter(c => c.enrolled)).pipe(delay(300));
  }
}
