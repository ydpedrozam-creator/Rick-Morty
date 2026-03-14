import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/characters',
        pathMatch: 'full'
    },
    {
        path: 'characters',
        loadComponent: () => import('./pages/components/charater-list/charater-list').then(m => m.CharaterList)   
    }
];
