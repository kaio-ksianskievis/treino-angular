import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Photo} from '../photo/photo';
import { PhotoComponent } from '../photo/photo.component';
import { LoginService } from '../login/login-service';
import { jwtDecode } from 'jwt-decode';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ValidationMassage } from '../validation-massage/validation-massage';
import { ComentarioInterface } from './ComentarioInterface';
import { DatePipe } from '@angular/common';
import { Comentario } from './comentario/comentario';


@Component({
  selector: 'app-detalhes-foto',
  imports: [
    PhotoComponent,
    ReactiveFormsModule,
    ValidationMassage,
    DatePipe,
    RouterLink,
    Comentario,
  ],
  templateUrl: './detalhes-foto.html',
  styleUrl: './detalhes-foto.css',
})
export class DetalhesFoto implements OnInit {
  formGroup: FormGroup;
  photo: Photo | null = null;
  idPhoto: number = 0;
  nome: string = '';
  listaComentarios: ComentarioInterface[] = [];
  constructor(
    private http: HttpClient,
    private activeRoute: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private loginService: LoginService,
    private router: Router,
    private formBuilder: FormBuilder,
  ) {
    this.formGroup = formBuilder.group({
      comentario: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.idPhoto = Number(this.activeRoute.snapshot.params['idPhoto']);
    this.listarComentarios();
    this.http.get<Photo>('http://localhost:3000/photos/' + this.idPhoto).subscribe({
      next: (res) => {
        if (res != null) {
          this.photo = res;
          this.cdr.markForCheck();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar foto:', err);
      },
    });
  }

  voltar() {
    const token = this.loginService.getToken();
    if (token) {
      const user: string | any = jwtDecode(token);
      this.nome = user.name;
      this.router.navigate(['/user', this.nome]);
    }
  }
  criarComentario() {
    if (this.formGroup.valid) {
      const texto = this.formGroup.get('comentario')?.value;
      this.http
        .post('http://localhost:3000/photos/' + this.idPhoto + '/comments', { commentText: texto })
        .subscribe({
          next: () => {
            this.listarComentarios();
            this.cdr.markForCheck();
          },
          error: (err) => {
            console.error('Erro ao criar comentário:', err);
          },
        });
    }
  }

  listarComentarios() {
    this.http
      .get<ComentarioInterface[]>('http://localhost:3000/photos/' + this.idPhoto + '/comments')
      .subscribe({
        next: (res) => {
          this.listaComentarios = res;
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Erro ao listar comentários:', err);
        },
      });
  }

  protected readonly Date = Date;
}
