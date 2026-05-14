import { Component, inject, OnInit, signal, Input } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BreadcrumbsComponent } from '../../../shared/components/breadcrumbs/breadcrumbs.component';
import { Course } from '../../../shared/models/course.model';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, BreadcrumbsComponent],
  template: `
    <div class="course-detail page-fade">
      <app-breadcrumbs />

      @if (course()) {
        <div class="course-hero">
          <div class="course-hero-content">
            <div class="course-tags">
              <span class="tag">{{ course()!.category }}</span>
              <span class="badge badge-{{ getLevelBadge(course()!.level) }}">{{ course()!.level }}</span>
            </div>
            <h1>{{ course()!.title }}</h1>
            <p>{{ course()!.description }}</p>

            <div class="course-meta">
              <div class="meta-item">
                <img [src]="course()!.instructorAvatar" [alt]="course()!.instructor" class="instructor-avatar" />
                <span>{{ course()!.instructor }}</span>
              </div>
              <div class="meta-item">⭐ {{ course()!.rating }}</div>
              <div class="meta-item">👥 {{ course()!.studentsCount }} alunos</div>
              <div class="meta-item">⏱ {{ course()!.duration }}</div>
            </div>
          </div>

          @if (course()!.enrolled && course()!.progress !== undefined) {
            <div class="course-progress-card">
              <div class="progress-label">Seu progresso</div>
              <div class="progress-pct">{{ course()!.progress }}%</div>
              <div class="progress-bar">
                <div class="progress-fill" [style.width.%]="course()!.progress"></div>
              </div>
              <p class="progress-hint">{{ getCompletedCount() }} de {{ course()!.lessons?.length }} aulas concluídas</p>
            </div>
          }
        </div>

        <div class="course-body">
          <div class="lessons-panel">
            <h2>Aulas do Curso</h2>
            <div class="lessons-list">
              @for (lesson of course()!.lessons ?? []; track lesson.id) {
                <a
                  [routerLink]="['lessons', lesson.id]"
                  routerLinkActive="active"
                  class="lesson-item"
                  [class.completed]="lesson.completed"
                >
                  <div class="lesson-status">
                    {{ lesson.completed ? '✓' : lesson.order }}
                  </div>
                  <div class="lesson-info">
                    <div class="lesson-title">{{ lesson.title }}</div>
                    <div class="lesson-duration">{{ lesson.duration }}</div>
                  </div>
                </a>
              }
            </div>

            <div class="routing-box">
              <div class="box-title">🧭 Rota com Resolver</div>
              <p>Esta página usa <code>courseResolver</code> — o curso é buscado <strong>antes</strong> da navegação completar. Se o slug não existir, você é redirecionado para <code>/404</code>.</p>
              <p style="margin-top: 8px">O <code>slug</code> também está disponível como <code>&#64;Input()</code> via <code>withComponentInputBinding()</code>:</p>
              <pre>&#64;Input() slug = '';  // injetado pelo router</pre>
              <p style="margin-top: 8px; color: var(--success)">Slug atual: <strong>{{ slug }}</strong></p>
            </div>
          </div>

          <div class="lesson-outlet">
            <router-outlet />
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .course-detail { padding: 32px 40px; max-width: 1200px; margin: 0 auto; }

    .course-hero {
      display: flex;
      gap: 32px;
      align-items: flex-start;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 32px;
      margin-bottom: 32px;
    }

    .course-hero-content {
      flex: 1;

      h1 { font-size: 26px; font-weight: 700; margin: 12px 0; line-height: 1.3; }
      > p { color: var(--text-muted); font-size: 15px; line-height: 1.7; }
    }

    .course-tags { display: flex; gap: 8px; margin-bottom: 4px; }

    .course-meta {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-top: 20px;
      font-size: 14px;
      color: var(--text-muted);
      flex-wrap: wrap;
    }

    .meta-item { display: flex; align-items: center; gap: 6px; }
    .instructor-avatar { width: 24px; height: 24px; border-radius: 50%; background: var(--bg); }

    .course-progress-card {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 24px;
      min-width: 220px;
      text-align: center;

      .progress-label { font-size: 12px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
      .progress-pct { font-size: 40px; font-weight: 800; color: var(--primary-light); line-height: 1; margin-bottom: 12px; }
      .progress-bar { height: 6px; background: var(--border); border-radius: 3px; overflow: hidden; margin-bottom: 10px; }
      .progress-fill { height: 100%; background: linear-gradient(90deg, var(--primary), var(--primary-light)); border-radius: 3px; }
      .progress-hint { font-size: 13px; color: var(--text-muted); }
    }

    .course-body {
      display: grid;
      grid-template-columns: 320px 1fr;
      gap: 24px;
      align-items: start;
    }

    .lessons-panel {
      h2 { font-size: 17px; font-weight: 600; margin-bottom: 16px; }
    }

    .lessons-list {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow: hidden;
      margin-bottom: 16px;
    }

    .lesson-item {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px 16px;
      border-bottom: 1px solid var(--border);
      text-decoration: none;
      color: var(--text);
      transition: all var(--transition);

      &:last-child { border-bottom: none; }
      &:hover { background: rgba(255,255,255,0.03); }
      &.active { background: rgba(99,102,241,0.1); border-left: 3px solid var(--primary); }
      &.completed .lesson-status { background: var(--success); color: white; }

      .lesson-status {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: var(--bg);
        border: 1px solid var(--border);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 700;
        flex-shrink: 0;
      }

      .lesson-info { flex: 1; }
      .lesson-title { font-size: 13px; font-weight: 500; }
      .lesson-duration { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
    }

    .routing-box {
      background: rgba(99,102,241,0.06);
      border: 1px solid rgba(99,102,241,0.2);
      border-radius: var(--radius);
      padding: 16px;

      .box-title { font-size: 13px; font-weight: 600; color: var(--primary-light); margin-bottom: 10px; }
      p { font-size: 12px; color: var(--text-muted); line-height: 1.6; }
      pre { margin-top: 6px; font-family: 'Fira Code', monospace; font-size: 11px; color: #a5b4fc; background: var(--bg); padding: 8px; border-radius: 4px; }
    }

    .lesson-outlet {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      min-height: 400px;
      overflow: hidden;
    }
  `]
})
export class CourseDetailComponent implements OnInit {
  @Input() slug = '';
  private route = inject(ActivatedRoute);
  course = signal<Course | null>(null);

  ngOnInit() {
    this.course.set(this.route.snapshot.data['course'] ?? null);
  }

  getLevelBadge(level: string): string {
    return { beginner: 'success', intermediate: 'warning', advanced: 'danger' }[level] ?? 'muted';
  }

  getCompletedCount(): number {
    return this.course()?.lessons?.filter(l => l.completed).length ?? 0;
  }
}
