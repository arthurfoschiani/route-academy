import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CoursesService } from '../../core/services/courses.service';
import { BreadcrumbsComponent } from '../../shared/components/breadcrumbs/breadcrumbs.component';
import { Course } from '../../shared/models/course.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, BreadcrumbsComponent],
  template: `
    <div class="dashboard page-fade">
      <app-breadcrumbs />

      <div class="page-header">
        <h1>Olá, {{ firstName() }} 👋</h1>
        <p>Continue de onde parou. Você tem {{ enrolledCourses().length }} curso(s) em andamento.</p>
      </div>

      <div class="grid grid-4" style="margin-bottom: 40px">
        <div class="stat-card">
          <div class="stat-label">Cursos Inscritos</div>
          <div class="stat-value">{{ enrolledCourses().length }}</div>
          <div class="stat-change up">↑ Ativos</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Aulas Concluídas</div>
          <div class="stat-value">4</div>
          <div class="stat-change up">↑ Esta semana</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Horas Estudadas</div>
          <div class="stat-value">12h</div>
          <div class="stat-change">Este mês</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Sequência</div>
          <div class="stat-value">7 dias</div>
          <div class="stat-change up">🔥 Mantendo!</div>
        </div>
      </div>

      <section>
        <div class="section-header">
          <h2>Meus Cursos</h2>
          <a routerLink="/courses" class="btn btn-ghost btn-sm">Ver todos</a>
        </div>
        <div class="grid grid-2">
          @for (course of enrolledCourses(); track course.id) {
            <div class="course-card card">
              <div class="course-thumb" [class]="'thumb-' + course.thumbnail">
                <div class="thumb-icon">{{ getCourseIcon(course.thumbnail) }}</div>
              </div>
              <div class="course-info">
                <div class="course-meta">
                  <span class="badge badge-{{ getLevelBadge(course.level) }}">{{ course.level }}</span>
                  <span class="course-duration">{{ course.duration }}</span>
                </div>
                <h3>{{ course.title }}</h3>
                <div class="progress-bar">
                  <div class="progress-fill" [style.width.%]="course.progress"></div>
                </div>
                <div class="progress-text">{{ course.progress }}% concluído</div>
                <a [routerLink]="['/courses', course.slug]" class="btn btn-primary btn-sm">
                  Continuar
                </a>
              </div>
            </div>
          }
        </div>
      </section>

      <div class="routing-panel">
        <h3>🧭 Conceitos de rota nesta página</h3>
        <div class="routing-grid">
          <div class="routing-item">
            <div class="routing-label">Guard aplicado</div>
            <code>authGuard (CanActivateFn)</code>
          </div>
          <div class="routing-item">
            <div class="routing-label">Data da rota</div>
            <code>data: &#123; breadcrumb: 'Dashboard', title: 'Dashboard' &#125;</code>
          </div>
          <div class="routing-item">
            <div class="routing-label">Breadcrumb</div>
            <code>BreadcrumbService (observa NavigationEnd)</code>
          </div>
          <div class="routing-item">
            <div class="routing-label">RouterLink</div>
            <code>[routerLink]="['/courses', course.slug]"</code>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { padding: 32px 40px; max-width: 1200px; margin: 0 auto; }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      h2 { font-size: 20px; font-weight: 600; }
    }

    .course-card {
      display: flex;
      gap: 20px;
      padding: 20px;
    }

    .course-thumb {
      width: 90px;
      height: 90px;
      border-radius: var(--radius-sm);
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;

      .thumb-icon { font-size: 36px; }
    }
    .thumb-routing { background: linear-gradient(135deg, #4f46e5, #7c3aed); }
    .thumb-rxjs { background: linear-gradient(135deg, #b45309, #d97706); }
    .thumb-signals { background: linear-gradient(135deg, #059669, #10b981); }

    .course-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;

      h3 { font-size: 15px; font-weight: 600; line-height: 1.4; }
    }

    .course-meta {
      display: flex;
      align-items: center;
      gap: 10px;
      .course-duration { font-size: 12px; color: var(--text-muted); }
    }

    .progress-bar {
      height: 4px;
      background: var(--border);
      border-radius: 2px;
      overflow: hidden;
    }
    .progress-fill { height: 100%; background: var(--primary); border-radius: 2px; transition: width 0.5s ease; }
    .progress-text { font-size: 12px; color: var(--text-muted); }

    .routing-panel {
      margin-top: 40px;
      background: rgba(99,102,241,0.06);
      border: 1px solid rgba(99,102,241,0.2);
      border-radius: var(--radius);
      padding: 24px;

      h3 { font-size: 15px; font-weight: 600; color: var(--primary-light); margin-bottom: 16px; }
    }

    .routing-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;

      .routing-item {
        .routing-label { font-size: 12px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 6px; }
        code { font-size: 12px; }
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  auth = inject(AuthService);
  private coursesService = inject(CoursesService);
  enrolledCourses = signal<Course[]>([]);
  firstName = computed(() => this.auth.user()?.name?.split(' ')[0] ?? '');

  ngOnInit() {
    this.coursesService.getEnrolled().subscribe(courses => {
      this.enrolledCourses.set(courses);
    });
  }

  getCourseIcon(thumbnail: string): string {
    const icons: Record<string, string> = {
      routing: '🗺️', rxjs: '🔄', signals: '⚡', performance: '🚀', forms: '📋', testing: '🧪'
    };
    return icons[thumbnail] ?? '📚';
  }

  getLevelBadge(level: string): string {
    return { beginner: 'success', intermediate: 'warning', advanced: 'danger' }[level] ?? 'muted';
  }
}
