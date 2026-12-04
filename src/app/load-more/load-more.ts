import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-load-more',
  imports: [],
  templateUrl: './load-more.html',
  styleUrl: './load-more.css',
})
export class LoadMore {
  @Input() hasMore: boolean = true

}
