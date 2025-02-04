import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './spinner.component.html',
  styleUrl: './spinner.component.scss'
})
export class SpinnerComponent implements OnInit, OnDestroy {
   message1 = document.getElementById('message-1') as HTMLElement;
  //  tip1 = document.getElementById('tip-1') as HTMLElement;
  //  messages: string[] = [
  //   'Now Loading',
  //   'Now Loading.',
  //   'Now Loading..',
  //   'Now Loading...'
  // ];
  // i: number = 0;
  // constructor(){}
  // ngOnDestroy(): void {
  //   throw new Error('Method not implemented.');
  // }
  // ngOnInit(): void {
  //   throw new Error('Method not implemented.');
  // }
  //  showMessage_1(): void {
  //   if (this.i === 4) { 
  //     this.i = 0; 
  //   }
  //   this.message1.textContent = this.messages[this.i];
  //   this.i++;
  // }
  

  messages: string[] = [
    'Loading',
    'Loading.',
    'Loading..',
    'Loading...',
  ];
  private intervalId: any;
  private i: number = 0;
  currentMessage: string = this.messages[0];
  ngOnInit(): void {
    this.intervalId = setInterval(() => this.showMessage(), 500);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  private showMessage(): void {
    if (this.i === 4) {
      this.i = 0;
    }
    this.currentMessage = this.messages[this.i];
    this.i++;
  }
}
