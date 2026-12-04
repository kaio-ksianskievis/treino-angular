import { Component, Input } from '@angular/core';

@Component({
  selector : 'photo-component',
  templateUrl : './photo.component.html',
})
export class PhotoComponent {
   @Input() description = "";
   @Input() url = "";
}
