import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService<T = any> {
  baseUrl = "https://freeapi.miniprojectideas.com/api/User"; 
  constructor(private _httpClient: HttpClient) { }

  logIn(data : any): Observable<T>{
    return this._httpClient
    .post<any>(`${this.baseUrl}/Login`, data)
    .pipe(
      map((response) => {
        return response;
      })
    )
    .pipe(
      catchError<any, any>((response: any) => {
        return throwError(response.error);
      })
    );
  }
}

