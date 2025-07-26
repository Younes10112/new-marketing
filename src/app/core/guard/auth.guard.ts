import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../service/auth-service/auth.service';
import { LocalStorageKeys } from '../model/local-storage.model';

@Injectable({
  providedIn: "root",
})
export class AuthGuardService{ 
  router : Router = inject(Router);
  constructor(private authService : AuthService){}
 canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean{
   if(localStorage.getItem(LocalStorageKeys.userLogin)){
    console.log('state.url home',state.url);
    return true;
  }
  else {
     console.log('state.url log in',state.url);
      this.router.navigate(['/login'])
      return false;
   }
 }
}
