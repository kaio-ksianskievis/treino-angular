import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginService } from '../login/login-service';
@Injectable()
export class Interceptor implements HttpInterceptor {
  constructor(private tokenService: LoginService){}
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.tokenService.getToken();
    if(this.tokenService.hasToken() && token){
      req = req.clone({
        setHeaders: {
          "x-access-token": token
        }
      })
    }
    return next.handle(req);


  }
}
