import { Routes } from '@angular/router';
import { AppLayout } from './layout/layout.component';
import { HomeComponent } from './pages/home/home.component';

export const appRoutes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
            {path:'', redirectTo:'home' ,pathMatch: 'full'},
            { path: 'home', component: HomeComponent  },
            {path:'products',loadChildren: () => import('./pages/products/products.routes')}
        ]
    },
    // { path: 'landing', component: Landing },
    // { path: 'notfound', component: Notfound },
    // { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notfound' }
];
