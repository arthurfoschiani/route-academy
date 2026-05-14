import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { CoursesService } from '../../../core/services/courses.service';
import { BreadcrumbsComponent } from '../../../shared/components/breadcrumbs/breadcrumbs.component';
import { Course, CourseLevel } from '../../../shared/models/course.model';

@Component({
  selector: 'app-courses-list',
  standalone: true,
  imports: [RouterLink, DecimalPipe, BreadcrumbsComponent],
  template: `
    <div class="courses-list page-fade">
      <app-breadcrumbs />

      <div class="page-header">
        <h1>Catálogo de Cursos</h1>
        <p>{{ filtered().length }} curso(s) disponíveis. Aprenda na prática.</p>
      </div>

      <div class="filters">
        <button
          class="filter-btn"
          [class.active]="levelFilter() === 'all'"
          (click)="levelFilter.set('all')"
        >Todos</button>
        @for (level of levels; track level) {
          <button
            class="filter-btn"
            [class.active]="levelFilter() === level"
            (click)="levelFilter.set(level)"
          >{{ levelLabel(level) }}</button>
        }
      </div>

      @if (loading()) {
        <div class="loading-grid grid grid-3">
          @for (i of [1,2,3,4,5,6]; track i) {
            <div class="skeleton-card"></div>
          }
        </div>
      } @else {
        <div class="grid grid-3">
          @for (course of filtered(); track course.id) {
            <a [routerLink]="['/courses', course.slug]" class="course-card">
              <div class="card-thumb" [class]="'thumb-' + course.thumbnail">
                <span class="thumb-icon">{{ getIcon(course.thumbnail) }}</span>
                @if (course.enrolled) {
                  <span class="enrolled-badge">Inscrito</span>
                }
              </div>
              <div class="card-body">
                <div class="card-meta">
                  <span class="badge badge-{{ getLevelBadge(course.level) }}">{{ course.level }}</span>
                  <div class="rating">⭐ {{ course.rating }}</div>
                </div>
                <h3>{{ course.title }}</h3>
                <p>{{ course.description }}</p>
                <div class="card-footer">
                  <div class="course-stats">
                    <span>📖 {{ course.lessonsCount }} aulas</span>
                    <span>⏱ {{ course.duration }}</span>
                    <span>👥 {{ course.studentsCount | number }}</span>
                  </div>
                  <div class="price">
                    {{ course.price === 0 ? 'Grátis' : 'R$ ' + course.price }}
                  </div>
                </div>
              </div>
            </a>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .courses-list { padding: 32px 40px; max-width: 1200px; margin: 0 auto; }

    .filters {
      display: flex;
      gap: 8px;
      margin-bottom: 28px;
      flex-wrap: wrap;

      .filter-btn {
        padding: 6px 16px;
        border-radius: 20px;
        border: 1px solid var(--border);
        background: transparent;
        color: var(--text-muted);
        font-size: 13px;
        font-weight: 500;
        transition: all var(--transition);
        cursor: pointer;

        &:hover { border-color: var(--primary); color: var(--text); }
        &.active { background: rgba(99,102,241,0.15); border-color: var(--primary); color: var(--primary-light); }
      }
    }

    .loading-grid .skeleton-card {
      height: 340px;
      background: var(--bg-card);
      border-radius: var(--radius);
      animation: pulse 1.5s ease-in-out infinite;
    }
    @keyframes pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }

    .course-card {
      display: flex;
      flex-direction: column;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow: hidden;
      text-decoration: none;
      transition: all var(--transition);

      &:hover { border-color: var(--primary); transform: translateY(-3px); box-shadow: var(--shadow); }
    }

    .card-thumb {
      height: 140px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;

      .thumb-icon { font-size: 48px; }

      .enrolled-badge {
        position: absolute;
        top: 12px;
        right: 12px;
        background: rgba(16,185,129,0.9);
        color: white;
        font-size: 11px;
        font-weight: 700;
        padding: 3px 10px;
        border-radius: 12px;
      }
    }

    .thumb-routing { background: linear-gradient(135deg, #4f46e5, #7c3aed); }
    .thumb-rxjs { background: linear-gradient(135deg, #b45309, #d97706); }
    .thumb-signals { background: linear-gradient(135deg, #059669, #10b981); }
    .thumb-performance { background: linear-gradient(135deg, #0e7490, #0891b2); }
    .thumb-forms { background: linear-gradient(135deg, #be185d, #db2777); }
    .thumb-testing { background: linear-gradient(135deg, #4338ca, #6d28d9); }

    .card-body {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      flex: 1;

      h3 { font-size: 15px; font-weight: 600; color: var(--text); line-height: 1.4; }
      p { font-size: 13px; color: var(--text-muted); line-height: 1.5; flex: 1; }
    }

    .card-meta { display: flex; align-items: center; justify-content: space-between; }
    .rating { font-size: 13px; color: var(--text-muted); }

    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 4px;
      padding-top: 12px;
      border-top: 1px solid var(--border);
    }

    .course-stats {
      display: flex;
      gap: 10px;
      font-size: 11px;
      color: var(--text-muted);
      flex-wrap: wrap;
    }

    .price {
      font-size: 14px;
      font-weight: 700;
      color: var(--success);
    }
  `]
})
export class CoursesListComponent implements OnInit {
  private service = inject(CoursesService);

  courses = signal<Course[]>([]);
  loading = signal(true);
  levelFilter = signal<'all' | CourseLevel>('all');
  levels: CourseLevel[] = ['beginner', 'intermediate', 'advanced'];

  filtered = computed(() => {
    const filter = this.levelFilter();
    if (filter === 'all') return this.courses();
    return this.courses().filter(c => c.level === filter);
  });

  ngOnInit() {
    this.service.getAll().subscribe(courses => {
      this.courses.set(courses);
      this.loading.set(false);
    });
  }

  levelLabel(level: string) {
    return { beginner: 'Iniciante', intermediate: 'Intermediário', advanced: 'Avançado' }[level] ?? level;
  }

  getIcon(thumbnail: string): string {
    return { routing: '🗺️', rxjs: '🔄', signals: '⚡', performance: '🚀', forms: '📋', testing: '🧪' }[thumbnail] ?? '📚';
  }

  getLevelBadge(level: string): string {
    return { beginner: 'success', intermediate: 'warning', advanced: 'danger' }[level] ?? 'muted';
  }
}
