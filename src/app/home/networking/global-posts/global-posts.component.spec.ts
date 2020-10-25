import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GlobalPostsComponent } from './global-posts.component';

describe('GlobalPostsComponent', () => {
  let component: GlobalPostsComponent;
  let fixture: ComponentFixture<GlobalPostsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [GlobalPostsComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GlobalPostsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
