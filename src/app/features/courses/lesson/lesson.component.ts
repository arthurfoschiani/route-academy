import { Component, Input, OnChanges, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CoursesService } from '../../../core/services/courses.service';
import { Lesson } from '../../../shared/models/course.model';

@Component({
  selector: 'app-lesson',
  standalone: true,
  template: `
    <div class="lesson-view page-fade">
      @if (lesson()) {
        <div class="lesson-header">
          <div class="lesson-order">Aula {{ lesson()!.order }}</div>
          <h2>{{ lesson()!.title }}</h2>
          <div class="lesson-meta">
            <span>⏱ {{ lesson()!.duration }}</span>
            @if (lesson()!.completed) {
              <span class="completed-badge">✓ Concluída</span>
            }
          </div>
        </div>

        <div class="video-player">
          <div class="video-placeholder">
            <div class="play-btn">▶</div>
            <p>Player de vídeo simulado</p>
          </div>
        </div>

        <div class="lesson-desc">
          <h3>Sobre esta aula</h3>
          <p>{{ lesson()!.description }}</p>
        </div>

        <div class="routing-box">
          <div class="box-title">🧭 Como esta rota funciona</div>
          <div class="route-fact">
            <span class="fact-label">Rota:</span>
            <code>/courses/:slug/lessons/:lessonId</code>
          </div>
          <div class="route-fact">
            <span class="fact-label">Tipo:</span>
            <span>Rota filha (child route) do CourseDetailComponent</span>
          </div>
          <div class="route-fact">
            <span class="fact-label">Parâmetro:</span>
            <code>lessonId = "{{ lessonId }}"</code> via <code>&#64;Input()</code>
          </div>
          <div class="route-fact">
            <span class="fact-label">Outlet:</span>
            <span>Renderizado no <code>&lt;router-outlet&gt;</code> do CourseDetailComponent</span>
          </div>
        </div>
      } @else if (loading()) {
        <div class="loading">Carregando aula...</div>
      } @else {
        <div class="empty-state">
          <div style="font-size: 48px">📖</div>
          <h3>Selecione uma aula</h3>
          <p>Clique em uma aula na lista ao lado para começar.</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .lesson-view { padding: 24px; }

    .lesson-header {
      margin-bottom: 20px;

      .lesson-order { font-size: 12px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; }
      h2 { font-size: 20px; font-weight: 700; margin-bottom: 10px; }
    }

    .lesson-meta {
      display: flex;
      align-items: center;
      gap: 14px;
      font-size: 13px;
      color: var(--text-muted);

      .completed-badge {
        background: rgba(16,185,129,0.15);
        color: #6ee7b7;
        padding: 2px 10px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 600;
      }
    }

    .video-player {
      border-radius: var(--radius-sm);
      overflow: hidden;
      margin-bottom: 20px;
    }

    .video-placeholder {
      height: 200px;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--text-muted);

      .play-btn {
        width: 48px;
        height: 48px;
        background: var(--primary);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        cursor: pointer;
        padding-left: 3px;
      }
    }

    .lesson-desc {
      margin-bottom: 20px;
      h3 { font-size: 15px; font-weight: 600; margin-bottom: 8px; }
      p { font-size: 14px; color: var(--text-muted); line-height: 1.7; }
    }

    .routing-box {
      background: rgba(99,102,241,0.06);
      border: 1px solid rgba(99,102,241,0.2);
      border-radius: var(--radius-sm);
      padding: 14px;

      .box-title { font-size: 12px; font-weight: 600; color: var(--primary-light); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px; }

      .route-fact {
        display: flex;
        gap: 8px;
        font-size: 12px;
        margin-bottom: 6px;
        align-items: baseline;

        .fact-label { color: var(--text-muted); min-width: 80px; font-weight: 500; }
        span { color: var(--text); }
      }
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 300px;
      gap: 12px;
      text-align: center;
      color: var(--text-muted);
      h3 { font-size: 18px; color: var(--text); }
      p { font-size: 14px; }
    }

    .loading { padding: 40px; text-align: center; color: var(--text-muted); }
  `]
})
export class LessonComponent implements OnChanges {
  @Input() lessonId = '';
  @Input() slug = '';

  private route = inject(ActivatedRoute);
  private service = inject(CoursesService);

  lesson = signal<Lesson | null>(null);
  loading = signal(false);

  ngOnChanges() {
    const courseSlug = this.slug || this.route.parent?.snapshot.paramMap.get('slug') || '';
    if (this.lessonId && courseSlug) {
      this.loading.set(true);
      this.service.getLessonById(courseSlug, this.lessonId).subscribe(lesson => {
        this.lesson.set(lesson ?? null);
        this.loading.set(false);
      });
    }
  }
}
