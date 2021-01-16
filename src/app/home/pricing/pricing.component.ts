import { CompileShallowModuleMetadata } from '@angular/compiler';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { INamedAttribute } from '../models/attributes.model';
import { ICategory } from '../models/cartegory.model';
import { ProductsService } from '../products/products.service';

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.scss'],
})
export class PricingComponent implements OnInit {
  @ViewChild('fileInput')
  fileInput: { nativeElement: { click: () => void; files: { [key: string]: File } } };
  file: File | null = null;
  status: number = 1;
  progressPage: boolean = true;
  errors: string[] = [];
  constructor(private productResources: ProductsService) {}

  categories: Observable<INamedAttribute[]>;
  selectedCategory: string = '0';

  onClickFileInputButton(): void {
    this.fileInput.nativeElement.click();
  }

  onChangeFileInput(): void {
    const files: { [key: string]: File } = this.fileInput.nativeElement.files;
    this.file = files[0];
    this.status = 2;
    this.uploadFile();
  }
  ngOnInit(): void {
    this.categories = this.productResources.getCategories$();
  }
  onSelectCategory() {
    this.status = 2;
  }

  uploadFile() {
    setTimeout(() => {
      this.status = 3;
      this.onProgress();
    }, 2000);
  }
  // onProgress() {
  //   setTimeout(() => {
  //     this.status = 'error';
  //   }, 3000);
  // }
  onProgress() {
    setTimeout(() => {
      this.status = 4;
      this.showResults();
    }, 2000);
  }
  showResults() {
    setTimeout(() => {
      this.progressPage = false;
    }, 1000);
  }
  retry() {
    this.selectedCategory = '0';
    this.status = 1;
    this.errors = [];
    this.file = null;
    this.progressPage = true;
  }
}
