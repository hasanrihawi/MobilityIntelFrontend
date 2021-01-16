import { CompileShallowModuleMetadata } from '@angular/compiler';
import { Component, OnInit, ViewChild } from '@angular/core';
import { timeout } from 'rxjs/operators';

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.scss'],
})
export class PricingComponent implements OnInit {
  @ViewChild('fileInput')
  fileInput: { nativeElement: { click: () => void; files: { [key: string]: File } } };
  file: File | null = null;
  status: number = 0;
  progressPage: boolean = true;
  errors: string[] = [];
  constructor() {}

  onClickFileInputButton(): void {
    this.fileInput.nativeElement.click();
  }

  onChangeFileInput(): void {
    const files: { [key: string]: File } = this.fileInput.nativeElement.files;
    this.file = files[0];
    this.status = 1;
    this.uploadFile();
  }
  ngOnInit(): void {}
  uploadFile() {
    setTimeout(() => {
      this.status = 2;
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
      this.status = 3;
      this.showResults();
    }, 2000);
  }
  showResults() {
    setTimeout(() => {
      this.progressPage = false;
    }, 1000);
  }
  retry() {
    this.status = 0;
    this.errors = [];
    this.file = null;
    this.progressPage = true;
  }
}
