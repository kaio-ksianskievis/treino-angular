import { Component} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { LoginService } from '../login/login-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ValidationMassage } from '../validation-massage/validation-massage';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cadastro_fotos',
  imports: [RouterLink, ReactiveFormsModule, ValidationMassage],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  formGroup: FormGroup;
  arquivo: File | null = null;
  usermame: string = '';
  constructor(private loginService: LoginService, formBuilder: FormBuilder, private http: HttpClient,private router : Router) {
    const token: string | any = this.loginService.getToken();
    if (token != null) {
      const user: string | any = jwtDecode(token);
      this.usermame = user.name;
    }
    this.formGroup = formBuilder.group({
      file: ['', Validators.required],
      descricao: ['', Validators.required],
    });

  }
  criar(){
    if(this.formGroup.valid){
      console.log(this.arquivo);
      const descricao = this.formGroup.get('descricao')?.value;
      const formData = new FormData();
      if(this.arquivo != null){
        formData.append('description', descricao);
        formData.append('allowComments', 'true');
        formData.append('imageFile', this.arquivo);
        this.http.post('http://localhost:3000/photos/upload',formData)
          .subscribe((res)=>{
              console.log("aqui chegou");
              this.router.navigate(['/user/'+this.usermame]);
          })
      }
    }
  }
  pegaArquivo(e : Event) {
    const input = e.target as HTMLInputElement | null;
    this.arquivo = input?.files?.[0] ?? null;

  }
}
