import { ChangeDetectorRef, Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { LoginService } from '../login/login-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ValidationMassage } from '../validation-massage/validation-massage';
import { HttpClient } from '@angular/common/http';
import { PhotoComponent } from '../photo/photo.component';

@Component({
  selector: 'app-cadastro_fotos',
  imports: [RouterLink, ReactiveFormsModule, ValidationMassage, PhotoComponent],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  formGroup: FormGroup;
  arquivo: File | null = null;
  fotoFoiSelecionada: boolean = false;
  preview: string = "";
  usermame: string = '';
  constructor(
    private loginService: LoginService,
    private formBuilder: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private dec: ChangeDetectorRef,
  ) {
    const token: string | any = this.loginService.getToken();
    if (token != null) {
      const user: string | any = jwtDecode(token);
      this.usermame = user.name;
    }
    this.formGroup = formBuilder.group({
      file: ['', Validators.required],
      descricao: ['', Validators.required],
      allowComments:['']
    });
  }
  criar() {
    if (this.formGroup.valid) {
      console.log(this.arquivo);
      const descricao = this.formGroup.get('descricao')?.value;
      const permicao = Boolean(this.formGroup.get('allowComments')?.value);

      const formData = new FormData();
      if (this.arquivo != null) {
        formData.append('description', descricao);
        formData.append('allowComments', String(permicao));
        formData.append('imageFile', this.arquivo);
        this.http.post('http://localhost:3000/photos/upload', formData).subscribe((res) => {
          console.log(res);
          this.router.navigate(['/user',this.usermame]);
        });
      }
    }
  }
  pegaArquivo(e: Event) {
    const input = e.target as HTMLInputElement | null;
    const file = input?.files?.[0] ?? null;

    if (!file) {
      return;
    }

    this.arquivo = file;
    this.preview = ''; // limpa o preview anterior na hora
    this.fotoFoiSelecionada = true;

    const reader = new FileReader();
    reader.onload = () => {
      this.preview = typeof reader.result === 'string' ? reader.result : '';
      this.dec.markForCheck();
    };
    reader.readAsDataURL(file);
  }

  limparFoto() {
    this.arquivo = null;
    this.preview = '';
    this.fotoFoiSelecionada = false;
    this.formGroup.get('file')?.reset();
    this.dec.markForCheck();
  }
}
