import { Component, Input} from '@angular/core';

@Component({
  selector: 'app-validation-massage',
  imports: [],
  templateUrl: './validation-massage.html',
  styleUrl: './validation-massage.css',
})
export class ValidationMassage {

  @Input() text: string = "";
}
