import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutsComponent } from './layouts.component';
import { LayoutsRoutingModule } from './layouts-routing.module';
import { UserListComponent } from '../views/user-list/user-list.component';
import { UserFormComponent } from '../views/user-form/user-form.component';
import { RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
     declarations: [
          LayoutsComponent,
          UserListComponent,
          UserFormComponent
     ],
     imports: [
          CommonModule,
          LayoutsRoutingModule,
          FormsModule,
          ReactiveFormsModule
     ]
})

export class LayoutsModule { }
