import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {

  // private apiUrl = 'https://libretranslate.com/translate';
  private apiUrl = 'https://translate.argosopentech.com/translate';

  constructor(private http: HttpClient) {}

  translate(text: string, targetLanguage: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    const body = JSON.stringify(
      {
        q: text,
        target: targetLanguage,
        source: 'en', // Change this if your source language is different
        format: 'text'
      }
    )

    return this.http.post(this.apiUrl, body, { headers });
  }
}
