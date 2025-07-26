import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from '../service/spinner-service/spinner.service';

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {

  constructor(private spinnerService:SpinnerService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // this.spinnerService.showSpinner(true);
    this.spinnerService.showSpinner(true);
    return next.handle(request).pipe(finalize(()=>{
      // this.spinnerService.showSpinner(false)
      this.spinnerService.showSpinner(false);
    }));
  }
}
