import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { retry, catchError, retryWhen, take, delay, concatMap, map, shareReplay } from 'rxjs/operators';
import { environment } from '@env/environment';
import { AuthService } from '@app/auth/auth.service';
import { IUser } from './user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}
  userServiceRoute = '/users';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  getUserById$(): Observable<any> {
    return this.http.get<IUser>(environment.serverUrl + this.userServiceRoute).pipe(
      map((body: any) => body),
      shareReplay(1),
      catchError(() => of('Error, could not load watchlist from api'))
    );
  }
}
