import { Component, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { PhotoComponent } from '../photo.component';
import { Photo } from '../photo';
import { PhotoService } from '../photo.service';
import { LoadMore } from '../../load-more/load-more';
import { Card } from '../../card/card';
import { DarkenOnHover } from '../../../directives/darken-on-hover/darken-on-hover';
import { JwtDecodeOptions } from 'jwt-decode';
import { LoginService } from '../../login/login-service';
import {jwtDecode} from 'jwt-decode';
import { Logout } from '../../logout/logout';
import { LoginButton } from '../../login-button/login-button';

@Component({
  selector: 'app-photo-list',
  imports: [PhotoComponent, LoadMore, Card, DarkenOnHover, Logout, LoginButton],
  templateUrl: './photo-list.html',
  styleUrl: './photo-list.css',
})
export class PhotoList {
  allPhotos: Photo[] = [];
  filteredPhotos: Photo[] = [];
  filter: string = '';
  hasMore: boolean = true;
  page: number = 1;
  username: string = '';
  nome: string = '';
  logado: boolean = false;

  fazFiltro(event: Event) {
    this.hasMore = true;
    if (event.type === 'input') {
      const input = event.target as HTMLInputElement;
      this.filter = input.value;

      const termo = this.filter.trim().toLowerCase();
      if (!termo) {
        this.filteredPhotos = this.allPhotos;
        this.dec.markForCheck();
        return;
      }

      this.filteredPhotos = this.allPhotos.filter((res) =>
        (res.description ?? '').toLowerCase().includes(termo),
      );
      this.dec.markForCheck();
    }
  }

  constructor(
    private photoService: PhotoService,
    private dec: ChangeDetectorRef,
    private activate: ActivatedRoute,
    private loginService: LoginService,
  ) {
    this.username = activate.snapshot.params['username'];
    photoService.listFromUserPaginaded(this.username, 1).subscribe((res) => {
      console.log(res);
      this.allPhotos = res;
      this.filteredPhotos = res;
      const token: string | any = this.loginService.getToken();
      if(token != null) {
        const user: string | any = jwtDecode(token);
        this.nome = user.name;
      }
      this.logado = this.loginService.hasToken();
      this.dec.markForCheck();
    });
  }
  loadMore() {
    this.photoService.listFromUserPaginaded(this.username, ++this.page).subscribe((res) => {
      if (res.length > 0) {
        this.allPhotos = this.allPhotos.concat(res);
        this.filteredPhotos = this.filteredPhotos.concat(res);
        this.dec.markForCheck();
      } else {
        this.hasMore = false;
        this.dec.markForCheck();
      }
    });
  }
}
