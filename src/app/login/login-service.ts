import { Injectable } from '@angular/core';

@Injectable({providedIn: 'root'})
export class LoginService {
   tokenKey:string = "token";
   constructor(){}

  getToken(){
     return window.localStorage.getItem(this.tokenKey);
  }
  setToken(token:any){
     window.localStorage.setItem(this.tokenKey, token);
  }
  deleteToken(){
     window.localStorage.removeItem(this.tokenKey);
  }
  hasToken(){
     return !!this.getToken();
  }

}
