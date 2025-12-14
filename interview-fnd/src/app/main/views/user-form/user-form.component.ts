import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../../shared/user-service.service';

@Component({
     selector: 'app-user-form',
     standalone: false,
     templateUrl: './user-form.component.html',
     styleUrl: './user-form.component.scss'
})

export class UserFormComponent implements OnInit {
     public userForm: FormGroup = new FormGroup({});
     public userId: string | null = null;

     constructor(
          private formBuilder: FormBuilder,
          private router: Router,
          private userService: UserService,
          private activateRoute: ActivatedRoute
     ) { }

     ngOnInit(): void {
          this.createUserForm();
          this.userId = this.activateRoute.snapshot.paramMap.get('id');

          if (this.userId) {
               this.loadUser(this.userId);
          }
     }

     public createUserForm() {
          this.userForm = this.formBuilder.group({
               name: new FormControl('', [Validators.required]),
               email: new FormControl('', [Validators.required, Validators.email]),
               date: new FormControl('', [Validators.required]),
               password: new FormControl('', [Validators.required]),
          })
     }

     public loadUser(userId: string) {
          this.userService.getUserById(userId).subscribe({
               next: ((res: any) => {
                    if (res) {
                         let userData = res.data;
                         this.userForm.patchValue({
                              name: userData.name,
                              email: userData.email,
                              password: userData.password,
                              date: userData.date
                         });
                    }
               }),
               error: ((error) => {
                    console.error(`Something went wrong!`);
               })
          })
     }

     public submit() {
          if (this.userForm.invalid) {
               console.error("Invalid form");
               return;
          }

          const payload = this.userForm.getRawValue();

          if (this.userId) {
               this.userService.editUser(this.userId, payload).subscribe({
                    next: (res: any) => {
                         console.log("User updated");
                         this.router.navigateByUrl('/user-list');
                    },
                    error: (err) => {
                         console.error("Error updating user:", err);
                    }
               });
          } else {
               this.userService.createUser(payload).subscribe({
                    next: (res: any) => {
                         console.log("User created");
                         this.router.navigateByUrl('/user-list');
                    },
                    error: (err) => {
                         console.error("Error creating user:", err);
                    }
               });
          }
     }
     
}
