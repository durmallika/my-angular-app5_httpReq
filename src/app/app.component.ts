import { Component, OnInit } from '@angular/core';
import { PostService } from './services/post.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  posts: any[] = [];

  constructor(private postService: PostService) { }


  ngOnInit() {
    this.postService.getPosts().subscribe(data => { 
      this.posts = data;
     });
  }


  title = 'my-angular-app5_httpReq';

}


