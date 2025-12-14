import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutsComponent } from './layouts.component';
import { UserListComponent } from '../views/user-list/user-list.component';
import { UserFormComponent } from '../views/user-form/user-form.component';

const routes: Routes = [
     {
          path: '',
          component: LayoutsComponent,
          children: [
               {
                    path: '',
                    component: UserListComponent,
                    pathMatch: 'full'
               },
               {
                    path: 'user-list',
                    component: UserListComponent,
               },
               {
                    path: 'user-form',
                    component: UserFormComponent,
               },
               {
                    path: 'edit-user/:id',
                    component: UserFormComponent,
               }

          ]
     }

];

@NgModule({
     imports: [RouterModule.forChild(routes)],
     exports: [RouterModule]
})
export class LayoutsRoutingModule { }