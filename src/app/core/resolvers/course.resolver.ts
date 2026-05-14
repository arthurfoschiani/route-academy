import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { EMPTY, catchError } from 'rxjs';
import { CoursesService } from '../services/courses.service';
import { Course } from '../../shared/models/course.model';
import { map } from 'rxjs/operators';

export const courseResolver: ResolveFn<Course> = (route) => {
  const service = inject(CoursesService);
  const router = inject(Router);
  const slug = route.paramMap.get('slug')!;

  return service.getBySlug(slug).pipe(
    map(course => {
      if (!course) {
        router.navigate(['/404']);
        return EMPTY as unknown as Course;
      }
      return course;
    }),
    catchError(() => {
      router.navigate(['/404']);
      return EMPTY;
    })
  );
};
