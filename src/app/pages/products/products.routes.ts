import { Routes } from "@angular/router";
import { ProductsPageComponent } from "./products-page/products-page.component";

export default [
    { path: '',component:ProductsPageComponent },
    { path: '**', redirectTo: '/notfound' }
] as Routes;