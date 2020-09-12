import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

import { CoreModule } from '@core';
import { SharedModule } from '@shared';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { QuoteService } from './quote.service';
import { NgsRevealModule } from 'ngx-scrollreveal';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { DashboardService } from './dashboard.service';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FormsModule } from '@angular/forms';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { ProductsComponent } from './products/products.component';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar';
import { AttributesListComponent } from './products/attribute/attributes.component';
import { ProductsService } from './products/products.service';
import { PriceBoxComponent } from './products/priceBox/priceBox.component';
import { DataTablesModule } from 'angular-datatables';
import { ProductRowComponent } from './products/productRow/productRow.component';
import { FilterByPipe } from './products/attribute/filter.pipe';
import { NgApexchartsModule } from 'ng-apexcharts';
import { WatchListComponent } from './watchList/watchList.component';
import { ComparisonChartComponent } from './comparisonChart/comparisonChart.component';
import { RatioLiveComponent } from './ratioLive/ratioLive.component';
import { RatioHistoryComponent } from './ratioHistory/ratioHistory.component';
const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
  suppressScrollX: true,
};
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    CoreModule,
    SharedModule,
    HomeRoutingModule,
    NgsRevealModule,
    NgbModule,
    NgxSpinnerModule,
    FormsModule,
    SlickCarouselModule,
    PerfectScrollbarModule,
    DataTablesModule,
    NgApexchartsModule,
  ],
  declarations: [
    HomeComponent,
    ProductsComponent,
    AttributesListComponent,
    PriceBoxComponent,
    ProductRowComponent,
    FilterByPipe,
    WatchListComponent,
    ComparisonChartComponent,
    RatioLiveComponent,
    RatioHistoryComponent,
  ],
  providers: [
    DashboardService,
    ProductsService,
    {
      provide: PERFECT_SCROLLBAR_CONFIG,
      useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG,
    },
  ],
})
export class HomeModule {}
