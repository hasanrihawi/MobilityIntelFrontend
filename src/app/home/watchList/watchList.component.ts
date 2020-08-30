import { Component, OnInit, AfterViewInit } from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { NgxSpinnerService } from 'ngx-spinner';
import { WatchListItem } from '../models/watchList.model';
import { DashboardService } from '../dashboard.service';
import { AuthService } from '@app/auth/auth.service';
import { map, finalize } from 'rxjs/operators';

@Component({
  selector: 'watch-list',
  templateUrl: './watchList.component.html',
  providers: [NgsRevealConfig],
})
export class WatchListComponent implements OnInit, AfterViewInit {
  isLoading = false;
  /* UI variables */
  watchListUIItems: WatchListItem[] = [];
  watchListCat: string[] = [];
  watchListCatActive: boolean = false;
  searchTermWatchList: string;
  staticAlertClosed = false;
  showUpdateWatchList: boolean = false;
  showEmptyValue: boolean = false;
  /* process variables */
  watchListitems: WatchListItem[] = [];
  watchListCatFilterItems: WatchListItem[] = [];
  watchListCatSelectedValues: string[] = [];
  constructor(
    revealConfig: NgsRevealConfig,
    private spinner: NgxSpinnerService,
    private dashboardService: DashboardService,
    public auth: AuthService
  ) {
    revealConfig.duration = 5000;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  ngAfterViewInit(): void {
    this.isLoading = true;
    this.getUserWatchList();
  }

  ngOnInit() {}

  /* Watch List */
  getUserWatchList() {
    this.spinner.show('watchList');
    this.dashboardService
      .getWatchList$()
      .pipe(
        map((ev) =>
          ev.map((h: { categoryName: string }) => {
            if (this.watchListCat.indexOf(h.categoryName) <= -1) this.watchListCat.push(h.categoryName);
            return h;
          })
        ),
        finalize(() => {
          this.spinner.hide('watchList');
          if (this.watchListUIItems.length == 0) this.showEmptyValue = true;
        })
      )
      .subscribe((result: WatchListItem[]) => {
        if (this.watchListCat.length > 1) this.watchListCatActive = true;
        this.watchListUIItems = this.watchListitems = result;
      });
  }

  watchlistCatFilter(event: any, itemvalue: string) {
    var that = this;
    this.searchTermWatchList = '';
    if (event.currentTarget.checked) this.watchListCatSelectedValues.push(itemvalue);
    else {
      this.watchListCatSelectedValues = this.watchListCatSelectedValues.filter((item) => item !== itemvalue);
      if (this.watchListCatSelectedValues.length == 0) {
        this.resetWatchListFilters();
        return;
      }
    }
    this.watchListCatFilterItems = this.watchListUIItems = this.watchListitems.filter(function (tag) {
      return that.watchListCatSelectedValues.indexOf(tag.categoryName) >= 0;
    });
  }

  searchWatchlist(): void {
    let term = this.searchTermWatchList.toLowerCase();
    var filterSide;
    if (this.watchListCatFilterItems.length > 0) {
      filterSide = this.watchListCatFilterItems;
    } else filterSide = this.watchListitems;
    if (term)
      this.watchListUIItems = filterSide.filter(function (tag) {
        return tag.name.toLowerCase().indexOf(term) >= 0;
      });
    else this.watchListUIItems = filterSide;
    if (this.watchListUIItems.length == 0) {
      this.showEmptyValue = true;
    } else this.showEmptyValue = false;
  }

  editWatchList() {
    this.showUpdateWatchList = true;
    this.resetWatchListFilters();
  }

  saveWatchListUpdate() {
    this.showUpdateWatchList = false;
  }
  resetWatchListFilters() {
    this.showEmptyValue = false;
    this.watchListUIItems = this.watchListitems;
    this.watchListCatFilterItems = [];
  }
  calculateRatio(price: number, ratio: number) {
    return ((ratio / 100) * price).toFixed(2);
  }
}
