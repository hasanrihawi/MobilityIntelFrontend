import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTopicsDropdownComponent } from './add-topics-dropdown.component';

describe('AddTopicsDropdownComponent', () => {
  let component: AddTopicsDropdownComponent;
  let fixture: ComponentFixture<AddTopicsDropdownComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [AddTopicsDropdownComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddTopicsDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
