import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../../../shared/shared.module';
import { AuthService } from '../../../core/service/auth-service/auth.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { LocalStorageKeys } from '../../../core/model/local-storage.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  providers: [AuthService,MessageService],
})
export class LoginComponent implements OnInit {
  authService : AuthService = inject(AuthService);
  http  = inject(HttpClient);
  router = inject(Router);
  logInObject = {
    "EmailId": "Younes@gmial.com",
    "Password": "12345",
  }
 constructor(private messageService: MessageService){}
  ngOnInit(): void {
    
  }
 logIn(){
  // console.log(this.logInObject);
  this.authService.logIn(this.logInObject).subscribe({
    next:(value)=> {
      console.log('Value', value);
      if(!value.result){
        this.messageService.add({severity: 'error', summary: 'Error', detail: value.message,});
      } else{
        this.messageService.add({severity: 'success',summary: 'Success',detail: 'Welcome',});
        localStorage.setItem(LocalStorageKeys.userLogin,JSON.stringify({
          // ...this.logInObject,
          EmailId: this.logInObject.EmailId,
          Password: this.logInObject.Password,
          token: value.data.token,
        }));
        setTimeout(()=>{
          this.router.navigate(['home'],{
            replaceUrl: true,
          });
        },500)
      }
    },
    error(err) {
      console.log('Error Log In', err)
    },
  })
 }
}
