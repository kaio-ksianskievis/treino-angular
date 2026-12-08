import { Component, Input } from '@angular/core';
const rota: string = "http://localhost:3000/imgs/"
@Component({
  selector : 'photo-component',
  templateUrl : './photo.component.html',
})
export class PhotoComponent {
   private _url = '';
   @Input() description = "";
   @Input() set url(url: string|undefined) {
     if(!url){
       this._url = "";
       return;
     }
     this._url = url.startsWith('data') ? url : rota + url;
   }
   get url() {
     return this._url;
   }
}
