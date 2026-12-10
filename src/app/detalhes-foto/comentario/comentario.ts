import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ComentarioInterface } from '../ComentarioInterface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-comentario',
  imports: [DatePipe, RouterLink],
  templateUrl: './comentario.html',
  styleUrl: './comentario.css',
})
export class Comentario {
  @Input() userName: string = '';
  @Input() text: string = '';
  @Input() data: Date = new Date();
}
