import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { retry, catchError, retryWhen, take, delay, concatMap, map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { WatchList, WatchListItem } from './Models/watchList.model';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  constructor(private http: HttpClient) {}
  watchListServiceRoute = '/WatchList';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  getWatchList$(): Observable<any> {
    return this.http.get<WatchListItem[]>(environment.serverUrl + this.watchListServiceRoute).pipe(
      map((body: any) => body.result[0].editions),
      catchError(() => of('Error, could not load watchlist from api'))
    );
  }

  //   postPersonalInfo$(wa: WatchList): Observable<any> {
  //     return this.http
  //       .put<PersonalInfo>(
  //         environment.serverUrl + this.userServiceRoute,
  //         JSON.stringify(personalInfo),
  //         this.httpOptions
  //       )
  //       .pipe(catchError(() => of('Error, could not post to api')));
  //   }

  //   postBusinessInfo$(businessInfo: BusinessInfo): Observable<any> {
  //     return this.http
  //       .post<BusinessInfo>(
  //         environment.serverUrl + this.businessServiceRoute,
  //         JSON.stringify(businessInfo),
  //         this.httpOptions
  //       )
  //       .pipe(catchError(() => of('Error, could not post to api')));
  //   }
}
