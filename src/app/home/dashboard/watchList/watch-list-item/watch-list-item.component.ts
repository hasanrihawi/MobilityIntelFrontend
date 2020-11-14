import { Component, OnInit, AfterViewInit, Output, Input, EventEmitter } from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { NgxSpinnerService } from 'ngx-spinner';
import { DashboardService } from '../../dashboard.service';
import { AuthService } from '@app/auth/auth.service';
import { CookieService } from 'ngx-cookie-service';
import { WatchListItem } from '@app/home/models/watchList.model';
import { ProductsService } from '@app/home/products/products.service';

@Component({
  selector: '[watch-list-item]',
  templateUrl: './watch-list-item.component.html',
  providers: [NgsRevealConfig],
})
export class WatchListItemComponent implements OnInit {
  @Input() item: WatchListItem;
  @Input() showUpdateWatchList: boolean = false;

  /* UI variables */
  watchListUIItems: WatchListItem[] = [];
  searchTermWatchList: string;
  staticAlertClosed = false;
  showEmptyValue: boolean = false;
  isExpandDetails: boolean = false;
  /* process variables */
  watchListitems: WatchListItem[] = [];
  watchListCatFilterItems: WatchListItem[] = [];
  watchListCatSelectedValues: string[] = [];
  constructor(
    revealConfig: NgsRevealConfig,
    private spinner: NgxSpinnerService,
    private dashboardService: DashboardService,
    public auth: AuthService,
    private cookieService: CookieService,
    private productsService: ProductsService
  ) {
    revealConfig.duration = 5000;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }

  ngOnInit() {}

  addToWatchListChart(edition: WatchListItem) {
    if (edition.isExistInWatchChart) {
      this.dashboardService.removeFromWatchChartEvent.next(edition.referenceId);
      console.log('send remove listener', edition.referenceId);

      return;
    }
    if (this.watchListitems.filter((g) => g.isExistInWatchChart == true).length >= 5) {
      return;
    }
    edition.isExistInWatchChart = true;
    this.dashboardService.postWatchListChart(edition.referenceId).subscribe(
      (g) => {
        this.dashboardService.addToWatchChart.next(edition);
      },
      (error) => {
        edition.isExistInWatchChart = false;
      }
    );
  }

  removeFromWatchlist(refId: string) {
    this.spinner.show('watchList');
    this.productsService.removeFromWatchList$(refId).subscribe((g) => {
      this.spinner.hide('watchList');
      this.dashboardService.removeFromWatchChartEvent.next(refId);
      this.watchListUIItems = this.watchListUIItems.filter((r) => r.referenceId != refId);
      this.watchListitems = this.watchListitems.filter((r) => r.referenceId != refId);
      this.watchListCatFilterItems = this.watchListCatFilterItems.filter((r) => r.referenceId != refId);
      if (this.watchListUIItems.length == 0) {
        this.showEmptyValue = true;
      }
    });
  }

  getProductName(name: string) {
    return name.split(':')[0];
  }
  getSpecValues(name: string) {
    return name.split(':')[1];
  }
  calculateRatio(price: number, ratio: number) {
    return ((ratio / 100) * price).toFixed(2);
  }
}
