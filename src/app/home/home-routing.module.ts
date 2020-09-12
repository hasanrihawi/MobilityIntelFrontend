import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { extract } from '@app/i18n';
import { Shell } from '@app/shell/shell.service';
import { ProductsComponent } from './products/products.component';
import { HomeComponent } from './dashboard/home.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  Shell.childRoutes([{ path: 'home', component: HomeComponent, data: { title: extract('Home') } }]),
  Shell.childRoutes([{ path: 'products', component: ProductsComponent, data: { title: extract('Product List') } }]),
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [],
})
export class HomeRoutingModule {}
