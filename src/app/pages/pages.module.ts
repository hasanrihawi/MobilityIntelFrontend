import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PagesRoutingModule } from './pages-routing.module';
import { CompleteRegistrationComponent } from './complateRegestration/completeRegistration.component';
import { NgsRevealModule, NgsRevealConfig } from 'ngx-scrollreveal';
import { ReactiveFormsModule } from '@angular/forms';
import { CompleteRegistrationService } from './complateRegestration/completeRegistration.service';

@NgModule({
  imports: [CommonModule, TranslateModule, PagesRoutingModule, NgsRevealModule, ReactiveFormsModule],
  declarations: [CompleteRegistrationComponent],
  providers: [NgsRevealConfig, CompleteRegistrationService],
})
export class PagesModule {}
