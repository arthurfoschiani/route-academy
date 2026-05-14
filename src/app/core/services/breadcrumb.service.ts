import { Injectable } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { filter, distinctUntilChanged } from 'rxjs/operators';
import { Breadcrumb } from '../../shared/models/breadcrumb.model';

@Injectable({ providedIn: 'root' })
export class BreadcrumbService {
  private readonly _crumbs$ = new BehaviorSubject<Breadcrumb[]>([]);
  readonly crumbs$ = this._crumbs$.asObservable();

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {
    this.router.events
      .pipe(
        filter(e => e instanceof NavigationEnd),
        distinctUntilChanged()
      )
      .subscribe(() => {
        const crumbs = this.buildCrumbs(this.activatedRoute.root);
        this._crumbs$.next(crumbs);
      });
  }

  private buildCrumbs(
    route: ActivatedRoute,
    url = '',
    crumbs: Breadcrumb[] = []
  ): Breadcrumb[] {
    const children = route.children;

    for (const child of children) {
      const routeURL = child.snapshot.url.map(s => s.path).join('/');
      const fullUrl = routeURL ? `${url}/${routeURL}` : url;

      const data = child.snapshot.routeConfig?.data ?? {};
      if (data['breadcrumb']) {
        crumbs.push({ label: data['breadcrumb'], url: fullUrl });
      }

      this.buildCrumbs(child, fullUrl, crumbs);
    }

    return crumbs;
  }
}
