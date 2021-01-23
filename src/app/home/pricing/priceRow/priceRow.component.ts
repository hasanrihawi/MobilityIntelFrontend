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
import { IEditionSearchForReturn } from '@app/home/models/pricing.model';

@Component({
  selector: '[price-row]',
  templateUrl: './priceRow.component.html',
  providers: [NgsRevealConfig],
})
export class PriceRowComponent implements OnInit {
  @Input() matchResult: IEditionSearchForReturn;

  constructor(revealConfig: NgsRevealConfig, private spinner: NgxSpinnerService) {
    revealConfig.duration = 5000;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  loader = false;
  selectedIndex: number = 0;

  ngOnInit() {}

  isSingleMatch() {
    if (this.matchResult.matchedEditions.length == 1 || this.matchResult.confidence == 'Approved') return true;
  }

  isMultipleMatch() {
    if (this.matchResult.matchedEditions.length > 1 && this.matchResult.confidence != 'Approved') return true;
  }

  isNoMatch() {
    if (this.matchResult.matchedEditions.length == 0) return true;
  }

  onCorrectMatchSelected(index: number) {
    this.selectedIndex = index;
    this.matchResult.confidence = 'Approved';
  }
}
