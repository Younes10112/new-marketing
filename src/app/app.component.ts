import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AppTopbar } from './layout/component/top-bar/top-bar.component';
import { HomeComponent } from "./pages/home/home.component";
import { FooterComponent } from "./layout/component/footer/footer.component";
import { AppLayout } from "./layout/layout.component";
import { TranslateService } from '@ngx-translate/core';
import {TranslateModule} from "@ngx-translate/core";
import { PrimeNG } from 'primeng/config';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ButtonModule,RouterModule,TranslateModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'marketing';
  constructor( private translate : TranslateService){
    // this.translate.addLangs(['de', 'en']);
    // // this.translate.setDefaultLang('en');
    this.translate.use('ar');
  }
  ngOnInit(): void {}
}
