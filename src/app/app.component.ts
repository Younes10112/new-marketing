import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, computed, effect, OnInit, Signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AppTopbar } from './layout/component/top-bar/top-bar.component';
import { HomeComponent } from "./pages/home/home.component";
import { FooterComponent } from "./layout/component/footer/footer.component";
import { AppLayout } from "./layout/layout.component";
import { TranslateService } from '@ngx-translate/core';
import {TranslateModule} from "@ngx-translate/core";
import { PrimeNG } from 'primeng/config';
import { SpinnerService } from './core/service/spinner-service/spinner.service';
import { ProgressBar } from 'primeng/progressbar';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ButtonModule,RouterModule,TranslateModule,ProgressBar],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'marketing';
  // visible : boolean = false ;
  visible : Signal<boolean> = computed(() => this.spinnerService._spinnerVisibility()); 

  constructor( private translate : TranslateService,private spinnerService: SpinnerService,private cdr: ChangeDetectorRef){
    // this.translate.addLangs(['de', 'en']);
    // // this.translate.setDefaultLang('en');
    this.translate.use('ar');
    effect(()=>{
       this.spinnerService._spinnerVisibility();  
    })
  }
  ngOnInit(): void {
  //   this.spinnerService.spinnerVisibility$.subscribe((value) => {
  //     this.visible = value;
  //     this.cdr.detectChanges(); // Trigger change detection
  // });
  }
}
