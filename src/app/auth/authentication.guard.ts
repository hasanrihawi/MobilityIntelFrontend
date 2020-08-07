import { Injectable } from '@angular/core';
import {
  Router,
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  ActivatedRoute,
} from '@angular/router';

import { Logger } from '@core';
import { CredentialsService } from './credentials.service';
import { AuthService } from './auth.service';
import { Observable, iif, of } from 'rxjs';
import { tap, map, concatMap } from 'rxjs/operators';

const log = new Logger('AuthenticationGuard');

@Injectable({
  providedIn: 'root',
})
export class AuthenticationGuard implements CanActivate {
  constructor(private authService: AuthService, private route: ActivatedRoute) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    return this.authService.isAuthenticated$.pipe(
      concatMap((_) => this.authService.handleAuthCallback()),
      concatMap((result) =>
        iif(() => result.loggedIn, of(true), this.authService.login(state.url).pipe(map((_) => false)))
      )
    );
  }
}
