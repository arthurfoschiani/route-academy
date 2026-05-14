import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { BreadcrumbService } from '../../../core/services/breadcrumb.service';

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [RouterLink, AsyncPipe],
  template: `
    @if (crumbs$ | async; as crumbs) {
      @if (crumbs.length > 0) {
        <nav class="breadcrumbs">
          <a routerLink="/home">Home</a>
          @for (crumb of crumbs; track crumb.url; let last = $last) {
            <span class="sep">›</span>
            @if (last) {
              <span class="current">{{ crumb.label }}</span>
            } @else {
              <a [routerLink]="crumb.url">{{ crumb.label }}</a>
            }
          }
        </nav>
      }
    }
  `,
  styles: [`
    .breadcrumbs {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: var(--text-muted);
      margin-bottom: 24px;

      a {
        color: var(--text-muted);
        text-decoration: none;
        transition: color var(--transition);
        &:hover { color: var(--primary-light); }
      }

      .sep { color: var(--border); }
      .current { color: var(--text); font-weight: 500; }
    }
  `]
})
export class BreadcrumbsComponent {
  private breadcrumbService = inject(BreadcrumbService);
  crumbs$ = this.breadcrumbService.crumbs$;
}
