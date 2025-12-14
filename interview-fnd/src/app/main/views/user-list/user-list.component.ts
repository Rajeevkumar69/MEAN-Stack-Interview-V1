import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../../shared/user-service.service';

@Component({
     selector: 'app-user-list',
     standalone: false,
     templateUrl: './user-list.component.html',
     styleUrl: './user-list.component.scss'
})

export class UserListComponent implements OnInit {
     public userData:any[]= [];

     constructor(
          private router:Router,
          private userService:UserService
     ){}

     ngOnInit(): void {
          this.getAllUsersData();
     }

     public getAllUsersData(){
          return new Promise((resolve, reject)=>{
               this.userService.getAllUsers().subscribe({
                    next:((res:any)=>{
                         if(res){
                              this.userData = res.data;
                              resolve(this.userData);
                         }
                    }),
                    error:((error)=>{
                         console.log(error.message);
                         reject(this.userData);
                    })
               })
          })
     }


     public editUser(userId:string){
         this.router.navigate(['/edit-user', userId]);
     }

     public deleteUser(userId:string){
          if(userId){
               this.userService.deleteUser(userId).subscribe({
                    next:((res)=>{
                         if(res){
                              console.log(`User deleted`);
                              window.location.reload();
                         }
                    }),
                    error:((error:any)=>{
                         console.error(error.message);
                    })
               })
          }

     }

     public addUser(){
          this.router.navigateByUrl('user-form');
     }



}
