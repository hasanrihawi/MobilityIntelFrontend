import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError, timer, Subject } from 'rxjs';
import { retry, catchError, retryWhen, take, delay, concatMap, map, takeUntil, shareReplay } from 'rxjs/operators';
import { environment } from '@env/environment';
import { IAttribute, INamedAttribute } from '../models/attributes.model';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  constructor(private http: HttpClient) {}
  brandsServiceRoute = '/Brands';
  categoriesServiceRoute = '/Categories';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };
  public selectedItems: Subject<string> = new Subject<string>();

  getBrands$(): Observable<IAttribute[]> {
    return this.http.get<IAttribute[]>(environment.serverUrl + this.brandsServiceRoute, this.httpOptions).pipe(
      map((body: any) => body.result),
      shareReplay(10),
      catchError(() => of('Error, could not load watchlist from api'))
    );
  }

  getCategories$(): Observable<INamedAttribute[]> {
    return this.http.get<INamedAttribute[]>(environment.serverUrl + this.categoriesServiceRoute, this.httpOptions).pipe(
      map((body: any) => body.result),
      shareReplay(10),
      catchError(() => of('Error, could not load watchlist from api'))
    );
  }
}
