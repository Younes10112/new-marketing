import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ApiService } from '../../../core/service/api-service/api.service';
import { ModulesNames } from '../../../core/model/enums.model';
import { TranslationService } from '../../../core/service/translation-service/translation.service';
import { Product } from '../../../core/model/product.model';
import { RouterLink } from '@angular/router';

 
@Component({
  selector: 'app-popular',
  standalone: true,
  imports: [CommonModule,ButtonModule,RouterLink],
  templateUrl: './popular.component.html',
  styleUrl: './popular.component.scss'
})
export class PopularComponent implements OnInit {
  apiService : ApiService = inject(ApiService);
  translationService: TranslationService = inject(TranslationService);
  disable : boolean = false;
  color1: string = 'Bluegray';
  disabledProductIndices: Set<number> = new Set();
  data : Product[] = [];
  // products =  [
  //   {
  //     price: '$140.00',
  //     image: 'picture/product-list/product-list-4-1.png'
  //   },
  //   {
  //         price: '$82.00',
  //         image: 'picture/product-list/product-list-4-2.png'
  //     },
  //     {
  //       price: '$54.00',
  //       image: 'picture/product-list/product-list-4-3.png'
  //     },
  //     {
  //       price: '$72.00',
  //       image: 'picture/product-list/product-list-4-4.png'
  //     },
  //     {
  //       price: '$99.00',
  //       image: 'picture/product-list/product-list-4-5.png'
  //     },
  //     {
  //       price: '$89.00',
  //       image: 'picture/product-list/product-list-4-6.png'
  //     }
  //   ];
    ngOnInit(): void {
      this.fetchData();
      // this.translateProducts('ar',this.p);
      // console.log('ppp',this.p)
    }
    fetchData(){
  this.apiService._prepareUrl(ModulesNames.products);
  this.apiService.getAll().subscribe({
    next: (data: any) => {
      this.data = data.map((item : any)=>{
        return{
         ...item,
         title : item.title.slice(0,45)
        }
       }).filter((item : any)=> item.rating.rate >= 4 );
      console.log('data', data);
      // console.log('translatedd Data', )
      // this.translateProducts('ar',this.data[1])
    },
    
    error: (err)=> {
      console.error("Error Fecthing Data", err);
    },
  })
  }
  translateProducts(targetLanguage: string, list : any[]): void {
      list.forEach((product: any) => {
      this.translationService.translate(product.title, targetLanguage).subscribe((response: any) => {
        product.translatedTitle = response.translatedText;
      }, error => {
        console.error('Error translating title:', error);
      });

      this.translationService.translate(product.description, targetLanguage).subscribe((response: any) => {
        product.translatedDescription = response.translatedText;
      }, error => {
        console.error('Error translating description:', error);
      });
    });
  }
}
