import { Routes } from '@angular/router';
import { AppLayout } from './layout/layout.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { AuthGuardService } from './core/guard/auth.guard';

export const appRoutes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
            {path:'', redirectTo:'home' ,pathMatch: 'full'},
            { path: 'home', component: HomeComponent  },
            {path:'products',loadChildren: () => import('./pages/products/products.routes')}
        ],
        canActivate: [AuthGuardService],
    },
    { path: 'login', component: LoginComponent },
    // { path: 'landing', component: Landing },
    // { path: 'notfound', component: Notfound },
    // { path: 'auth', loadChildren:  () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notFound' }
];
