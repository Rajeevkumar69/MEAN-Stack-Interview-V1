import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
     providedIn: 'root'
})
export class UserService {

     private baseUrl = `http://localhost:5500/api/users`;

     constructor(private http: HttpClient) { }

     public getAllUsers() {
          const url = `${this.baseUrl}/all`;
          return this.http.get(url);
     }

     public createUser(payload: any) {
          const url = `${this.baseUrl}/create`;
          return this.http.post(url, payload);
     }

     public deleteUser(userId: any) {
          const url = `${this.baseUrl}/delete/${userId}`;
          return this.http.delete(url);
     }

     public editUser(userId: any, payload: any) {
          const url = `${this.baseUrl}/edit/${userId}`;
          return this.http.patch(url, payload);
     }

     public getUserById(userId:string){
          const url = `${this.baseUrl}/${userId}`;
          return this.http.get(url);
     }
}
