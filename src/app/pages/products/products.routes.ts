import { Routes } from "@angular/router";
import { ProductsPageComponent } from "./products-page/products-page.component";
import { ProductDetailsComponent } from "./product-details/product-details.component";

export default [
    { path: '',component:ProductsPageComponent},
    { path: 'product-details',component:ProductDetailsComponent},

    { path: '**', redirectTo: '/notfound' }
] as Routes;