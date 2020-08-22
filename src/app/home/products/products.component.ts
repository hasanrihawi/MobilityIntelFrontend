import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { ProductsService } from './products.service';
import { map, tap, finalize } from 'rxjs/operators';
import {
  INamedAttribute,
  IAttribute,
  ICatigoryDependencies,
  IAttributeValue,
  IDependencyItem,
} from '../models/attributes.model';
import { from, Subject, of } from 'rxjs';

@Component({
  selector: 'app-shell',
  templateUrl: './products.component.html',
  providers: [NgsRevealConfig],
})
export class ProductsComponent implements OnInit {
  constructor(revealConfig: NgsRevealConfig, private productsService: ProductsService) {
    revealConfig.duration = 5000;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  dependancies: ICatigoryDependencies[] = [];
  filterBoxes: IAttributeValue[] = [];
  brands = this.productsService.getBrands$().pipe(
    map((body: INamedAttribute[]) => {
      return body.map((t) => t.name);
    })
  );

  category = this.productsService.getCategories$().pipe(
    tap((body) => {
      this.dependancies = body.map((r) => {
        let value: ICatigoryDependencies = {
          name: r.name,
          values: [],
        };
        r.attributes.map((at) => {
          value.values.push(at.name);
          const found = this.filterBoxes.some((el) => el.name === at.name);
          if (!found) this.filterBoxes.push(at);
        });
        return value;
      });
    }),
    map((body: INamedAttribute[]) => {
      return body.map((t) => t.name);
    }),
    finalize(() => {})
  );

  /* UI Variables */
  isCollapsed = false;
  dependanciesUi: IDependencyItem[] = [];
  selectedDependancies: Set<string> = new Set<string>();
  selectedItems(type: string, values: Set<string>) {
    if (type === 'Category' && values.size != 0) {
      this.selectedDependancies.clear();
      values.forEach((element) => {
        var dep = this.dependancies.find((a) => a.name == element).values;
        dep.forEach((ielement) => {
          if (!this.selectedDependancies.has(ielement)) {
            this.selectedDependancies.add(ielement);
          }
        });
      });
      this.initiateDependenciesFilters();
    } else if (type === 'Category' && values.size == 0) {
      this.dependanciesUi = [];
    }
  }
  initiateDependenciesFilters() {
    this.dependanciesUi = this.dependanciesUi.filter((t) => this.selectedDependancies.has(t.name));
    this.selectedDependancies.forEach((element) => {
      if (this.dependanciesUi.find((d) => d.name == element)) return;
      var tt = this.filterBoxes.find((g) => g.name == element).values;
      var er = this.filterBoxes
        .filter((t) => t.name === element)
        .map((j) => {
          return j.values;
        });
      let itemToAdd: IDependencyItem = {
        name: element,
        items: from(er),
      };
      this.dependanciesUi.push(itemToAdd);
    });
  }
  ngOnInit() {}
  addIfNotExist(item: string, array: string[]) {
    const found = array.some((el) => el === item);
    if (!found) array.push(item);
    return array;
  }
}
