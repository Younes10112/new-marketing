import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {
  private _spinnerVisibility: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  spinnerVisibility$ = this._spinnerVisibility.asObservable();
  private onlineStatus = new BehaviorSubject<boolean>(navigator.onLine);
  onlineStatus$ = this.onlineStatus.asObservable();
  constructor() {
    window.addEventListener('online', () => this.updateStatus(true));
    window.addEventListener('offline', () => this.updateStatus(false));
  }
  showSpinner(value: boolean) {
    this._spinnerVisibility.next(value);
  }
  private updateStatus(status: boolean) {
    this.onlineStatus.next(status);
  }
}
