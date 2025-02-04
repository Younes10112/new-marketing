import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {
  private _spinnerVisibility: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  spinnerVisibility$ = this._spinnerVisibility.asObservable();
  constructor() {}
  showSpinner(value: boolean) {
    this._spinnerVisibility.next(value);
  }
}
