import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';

@Component({
  selector: 'app-shell',
  templateUrl: './products.component.html',
  providers: [NgsRevealConfig],
})
export class ProductsComponent implements OnInit {
  constructor(revealConfig: NgsRevealConfig) {
    revealConfig.duration = 5000;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }

  ngOnInit() {}
}
