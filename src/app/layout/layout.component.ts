import { AfterViewInit, ChangeDetectorRef, Component, OnInit, Renderer2, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppTopbar } from "./component/top-bar/top-bar.component";
import { FooterComponent } from "./component/footer/footer.component";
import { HomeComponent } from "../pages/home/home.component";
import { NavigationEnd, NavigationError, NavigationStart, Router, RouterModule } from '@angular/router';
import { SpinnerComponent } from "../common/spinner/spinner.component";
import { SpinnerService } from '../core/service/spinner-service/spinner.service';
import { ProgressBar } from 'primeng/progressbar';
import { filter } from 'rxjs';

@Component({
    selector: 'app-layout',
    standalone: true,
    imports: [CommonModule, AppTopbar, FooterComponent, RouterModule, SpinnerComponent],
    template: `
    <!-- <p-progressbar *ngIf="visible" mode="indeterminate" [style]="{ height: '6px' ,position: 'fixed', top: '0', left: '0', right: '0','z-index': 9999}" color="var(--primary-color)" /> -->
    <app-topbar></app-topbar>
    <app-spinner *ngIf="navigation"></app-spinner>
    <router-outlet></router-outlet>
    <!-- <app-home></app-home> -->
    <app-footer></app-footer>
    `
})
export class AppLayout implements OnInit{
    visible : boolean = false ;
    navigation : boolean = false;
    constructor(private spinnerService: SpinnerService, private cdr: ChangeDetectorRef ,private router: Router) {
        router.events
      .pipe(filter((event) => event instanceof NavigationStart))
      .subscribe((event: any) => {
        console.log('open',event);
        this.navigation = true;
      });
    router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        console.log('close');
        this.navigation = false;
      });
    router.events
      .pipe(filter((event) => event instanceof NavigationError))
      .subscribe((event: any) => {
        this.navigation = false;
      });

    setTimeout(() => {
      this.navigation = false;
    }, 10000);
    }
    ngOnInit(): void {
        // this.spinnerService.spinnerVisibility$.subscribe((value) => {
        //     this.visible = value;
        //     this.cdr.detectChanges(); // Trigger change detection
        // });
    }
    // ngAfterViewInit(): void {
    //     this.spinnerService.spinnerVisibility$.subscribe((value) => {
    //         this.visible = value;
    //         this.cdr.detectChanges(); // Trigger change detection
    //     });
    //     console.log('value', this.visible)
    // }
}
