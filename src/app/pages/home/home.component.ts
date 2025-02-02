import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { map, Observable, of, startWith } from 'rxjs';
import { BannerComponent } from "./banner/banner.component";
import { PopularComponent } from "./popular/popular.component";
import { FooterComponent } from "../../layout/component/footer/footer.component";
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BannerComponent, PopularComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  
}
