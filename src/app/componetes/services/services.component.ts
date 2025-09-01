
import { Component, OnInit, Inject } from '@angular/core';
import { ServicesService } from './services.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
  providers: [ServicesService]
})
export class ServicesComponent implements OnInit {
 
  title = 'first';
  public posts: any;
  constructor(private ServicesService: ServicesService) {}

  ngOnInit() {
    this.getPosts();
  }

  getPosts() {
    this.ServicesService.fetchPosts().subscribe(data => {
      this.posts = data;
    });
  }
}
