import { Component, OnInit, Input } from '@angular/core';
import { IPost } from '../models/post.model';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss'],
})
export class PostComponent implements OnInit {
  @Input() data: IPost = new IPost();
  constructor() {}

  ngOnInit(): void {}

  goToComments() {}
}
