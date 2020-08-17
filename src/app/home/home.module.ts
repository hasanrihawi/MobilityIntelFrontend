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
  ],
  declarations: [HomeComponent],
  providers: [DashboardService],
})
export class HomeModule {}
