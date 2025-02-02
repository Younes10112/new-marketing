import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { StyleClassModule } from 'primeng/styleclass';
import { ButtonModule } from 'primeng/button';
import {TranslateModule} from "@ngx-translate/core";
@Component({
    selector: 'app-topbar',
    templateUrl: './top-bar.component.html',
    standalone: true,
    imports: [RouterModule, CommonModule, StyleClassModule,ButtonModule,TranslateModule],
})
export class AppTopbar {
    // items!: MenuItem[];
    private darkModeKey = 'darkMode';
    isDark !: boolean;
    constructor(public router : Router) {
        this.loadDarkModePreference();
    }
    // toggleDarkMode() {
    //     const element = document.querySelector('html');
    //     element?.classList.toggle('app-dark');
    // }
    toggleDarkMode(): void {
        const element = document.querySelector('html');
        if (element) {
          element.classList.toggle('app-dark');
          const isDarkMode = element.classList.contains('app-dark');
          this.isDark = isDarkMode;
          console.log(isDarkMode);
          localStorage.setItem(this.darkModeKey, JSON.stringify(isDarkMode));
        }
      }
      private loadDarkModePreference(): void {
        const savedMode = localStorage.getItem(this.darkModeKey);
        const isDarkMode = savedMode ? JSON.parse(savedMode) : false;
        const element = document.querySelector('html');
        if (element) {
          if (isDarkMode) {
            element.classList.add('app-dark');
          } else {
            element.classList.remove('app-dark');
          }
        }
        this.isDark = isDarkMode;
      }
    // toggleDarkMode() {
    //     this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
    // }
}