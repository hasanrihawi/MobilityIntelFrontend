import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { finalize, tap, map } from 'rxjs/operators';

import { QuoteService } from './quote.service';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { AuthService } from '@app/auth/auth.service';
import { DashboardService } from './dashboard.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { WatchListItem } from './models/watchList.model';
interface Alert {
  type: string;
  message: string;
}
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  providers: [NgsRevealConfig],
})
export class HomeComponent implements OnInit {
  isLoading = false;
  /* UI variables */

  staticAlertClosed = false;

  /* process variables */

  constructor(
    private revealConfig: NgsRevealConfig,
    private dashboardService: DashboardService,
    private spinner: NgxSpinnerService,
    public auth: AuthService
  ) {
    revealConfig.duration = 5000;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }

  ngOnInit() {}

  /* Alert Box */
  close() {
    this.staticAlertClosed = true;
  }
}
