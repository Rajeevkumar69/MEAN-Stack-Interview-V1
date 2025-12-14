import { Routes } from '@angular/router';

export const routes: Routes = [
     {
          path: '',
          loadChildren: () => import('./main/layouts/layouts.module').then(m => m.LayoutsModule)
     }
];
