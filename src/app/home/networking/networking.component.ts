import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ITopic } from './models/post.model';
import { NetworkingService } from './networking.service';

@Component({
  selector: 'app-networking',
  templateUrl: './networking.component.html',
  styleUrls: ['./networking.component.scss'],
})
export class NetworkingComponent implements OnInit {
  constructor(private route: ActivatedRoute, private router: Router, private networkingService: NetworkingService) {}
  tobics: Observable<ITopic[]>;
  ngOnInit(): void {
    this.tobics = this.networkingService.getTobics$();
  }
  addToNetworkFilter(item: string) {
    var currentItemsroute = this.route.snapshot.children[0].paramMap.getAll('items')[0];
    var currentItems;
    if (currentItemsroute) {
      currentItems = currentItemsroute.split(',');
      if (currentItems.includes(item)) {
        currentItems = currentItems.filter((h) => h != item);
      } else currentItems.push(item);
    } else currentItems = [item];
    this.router.navigate(['/networking/posts/global', { items: currentItems }]);
  }
}
