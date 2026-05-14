import { Routes } from '@angular/router';
import { courseResolver } from '../../core/resolvers/course.resolver';

export const COURSES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./courses-list/courses-list.component').then(m => m.CoursesListComponent),
    title: 'Catálogo de Cursos',
  },
  {
    path: ':slug',
    loadComponent: () =>
      import('./course-detail/course-detail.component').then(m => m.CourseDetailComponent),
    resolve: { course: courseResolver },
    data: { breadcrumb: 'Detalhes do Curso' },
    children: [
      {
        path: 'lessons/:lessonId',
        loadComponent: () =>
          import('./lesson/lesson.component').then(m => m.LessonComponent),
        title: 'Aula',
        data: { breadcrumb: 'Aula' },
      },
    ],
  },
];
