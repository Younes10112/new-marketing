import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { ApiService } from '../../../core/service/api-service/api.service';
import { ModulesNames } from '../../../core/model/enums.model';
import { DataViewModule } from 'primeng/dataview';


@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [CommonModule,SharedModule,DataViewModule],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.scss'
})
export class ProductsPageComponent implements OnInit {
  apiService : ApiService = inject(ApiService);
  products = signal<any>([]);
  constructor(){}
  
  ngOnInit(): void {
    this.fetchData();
  }
    fetchData(){
    this.apiService._prepareUrl(ModulesNames.products);
    this.apiService.getAll().subscribe({
      next: (data: any) => {
        const data1 = data.map((item : any)=>{
          return{
           ...item,
          }
         });
         this.products.set([...data1])
        console.log('data', this.products());
        // console.log('translatedd Data', )
        // this.translateProducts('ar',this.data[1])
      },
      
      error: (err)=> {
        console.error("Error Fecthing Data", err);
      },
    })
    }
}
