import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { ApiService } from '../../../core/service/api-service/api.service';
import { ModulesNames, SectionsNames } from '../../../core/model/enums.model';
import { MenuItem } from 'primeng/api';
import { SpinnerComponent } from "../../../common/spinner/spinner.component";
import { SpinnerService } from '../../../core/service/spinner-service/spinner.service';
import { Product } from '../../../core/model/product.model';
import { debounceTime, Observable, Subject } from 'rxjs';



@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.scss',
  providers:[ApiService]
})
export class ProductsPageComponent implements OnInit {
  apiService : ApiService = inject(ApiService);
  products = signal<Product[]>([]);
  items: MenuItem[] | undefined;
  categories: any[] | undefined;

  selectedCategory: any;
 
  _getData: Subject<void> = new Subject();
  getData$: Observable<void> = this._getData.asObservable();

  home: MenuItem | undefined;
  constructor(private spinnerService: SpinnerService,public cdr: ChangeDetectorRef){
    this.initHeader();
  }
  
  ngOnInit(): void {
    this.fetchData();
    this.fetchCategories();
  //   this.categories = [
  //     { name: 'New York', code: 'NY' },
  //     { name: 'Rome', code: 'RM' },
  //     { name: 'London', code: 'LDN' },
  //     { name: 'Istanbul', code: 'IST' },
  //     { name: 'Paris', code: 'PRS' }
  // ];
  }
    fetchData(){
      // this.spinnerService.showSpinner(true);
      this.apiService._prepareUrl(ModulesNames.products);
      this.apiService.getAll().subscribe({
        next: (data: any) => {
          // this.spinnerService.showSpinner(false);
          // this.spinnerService.spinnerVisibility.next(false);

        //   const data1 : any = data?.map((item : Product)=>{
        //   return{
        //    ...item,
        //   }
        // });
        const data1: Product[] = Array.isArray(data) ? data.map((item: Product) => {
          return {
              ...item,
          };
        }) : [];
        this.products.set([...data1])
        console.log('data', this.products());
        // this.spinnerService.showSpinner(false);

        // console.log('translatedd Data', )
        // this.translateProducts('ar',this.data[1])
      },
      
      error: (err)=> {
        console.error("Error Fecthing Data", err);
        // this.spinnerService.showSpinner(false);
      },
    })
    }
    fetchCategories(){
      this.apiService._prepareUrl(ModulesNames.products,SectionsNames.categories);
      this.apiService.getAll().subscribe({
        next: (response) => {
          // this.categories = [];
          console.log('cat',response)
          this.categories = response.map((item: any)=>{
             return {
              code: item,
              name: item,
             }
          });
          // this.categories?.unshift({
          //   code:'all',
          //   name:'All'
          // })
        },
        error: (err)=> {
          console.log("Error Fetching Data",err)
        },
      })
    }
    getProductCategory(keyWord : string){
      this.apiService._prepareUrl(ModulesNames.products,SectionsNames.category);
      // this.getData$.pipe(debounceTime(500)).subscribe(()=>{})
      this.apiService.getById(keyWord).subscribe({
        next: (response) => {
          const data: Product[] = Array.isArray(response) ? response.map((item: Product) => {
            return {
                ...item,
            };
          }) : [];
          this.products.set([...data])
          console.log('response',response)
          console.log('response this.products',this.products())
        },
        error(err) {
          console.error("Error Fecthing Product Category", err);
        },
      })
    }
    ngModelChange(event : any){
      console.log('event',event)
      if(event == null) this.fetchData();
      else this.getProductCategory(event);
    }
    onClear(event: any){
    this.fetchData()
    }
    // fetch(){
    //   if(this.selectedCategory == null) this.fetchData();
    //   else this._getData.next();
    // }
    initHeader(){
      this.items = [
        { label: 'Products' },
    ];
    this.home = { icon: 'pi pi-home', routerLink: '/' };
    }
}
