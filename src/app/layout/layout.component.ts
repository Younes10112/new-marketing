import { Component, Renderer2, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppTopbar } from "./component/top-bar/top-bar.component";
import { FooterComponent } from "./component/footer/footer.component";
import { HomeComponent } from "../pages/home/home.component";
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-layout',
    standalone: true,
    imports: [CommonModule, AppTopbar, FooterComponent,RouterModule],
    template: `
    <app-topbar></app-topbar>
    <router-outlet></router-outlet>
     <!-- <app-home></app-home> -->
    <app-footer></app-footer>
    `
})
export class AppLayout {
    constructor() {}
}
