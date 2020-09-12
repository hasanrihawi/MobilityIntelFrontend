import {
  Component,
  OnInit,
  ViewEncapsulation,
  Input,
  ChangeDetectionStrategy,
  ViewChild,
  AfterViewInit,
  Output,
  EventEmitter,
} from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { NgxSpinnerService } from 'ngx-spinner';
import { IRatioLiveItem } from '@app/home/models/ratioLiveItems.model';

@Component({
  selector: 'ratioLive-main',
  templateUrl: './ratioLive.component.html',
  providers: [NgsRevealConfig],
})
export class RatioLiveComponent implements OnInit {
  ratioLiveItems: IRatioLiveItem[] = [
    {
      brandName: 'Apple',
      brandReferenceId: '333',
      ratio: 4.2,
    },
    {
      brandName: 'Samsung',
      brandReferenceId: '333',
      ratio: -2.4,
    },
    {
      brandName: 'Lenovo',
      brandReferenceId: '333',
      ratio: 2.4,
    },
    {
      brandName: 'Hp',
      brandReferenceId: '333',
      ratio: 4.4,
    },
    {
      brandName: 'Sony',
      brandReferenceId: '333',
      ratio: 1.2,
    },
    {
      brandName: 'HTC',
      brandReferenceId: '333',
      ratio: -0.3,
    },
    {
      brandName: 'HTC',
      brandReferenceId: '333',
      ratio: 0.3,
    },
    {
      brandName: 'HTC',
      brandReferenceId: '333',
      ratio: 0.3,
    },
    {
      brandName: 'HTC',
      brandReferenceId: '333',
      ratio: -0.3,
    },
  ];
  constructor(revealConfig: NgsRevealConfig, private spinner: NgxSpinnerService) {
    revealConfig.duration = 5000;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }

  loaded: boolean = true;

  ngOnInit() {}
}
