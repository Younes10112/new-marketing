import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private url : string = "https://fakestoreapi.com";
  private mainUrl = "";
  private module = "";
  private section = "";
  constructor(private _httpClient: HttpClient) {
    this._initMainUrl();
   }
  _initMainUrl(){
    if(!this.section) {
      this.mainUrl =`${this.url}/${this.module}`;
    }else {
      this.mainUrl =`${this.url}/${this.module}/${this.section}`;
    }
  }
  _prepareUrl(module : string, section?: string){
    this.module = module;
    this.section = section ? section : "";
    this._initMainUrl();
  }

  getAll(): Observable<any> {
    return this._httpClient
      .get<any>(`${this.mainUrl}`)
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
  getById(id : string): Observable<any> {
    return this._httpClient
      .get<any>(`${this.mainUrl}/${id}`)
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
  
