import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerticalSidenav } from './vertical-sidenav';

describe('VerticalSidenav', () => {
  let component: VerticalSidenav;
  let fixture: ComponentFixture<VerticalSidenav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VerticalSidenav],
    }).compileComponents();

    fixture = TestBed.createComponent(VerticalSidenav);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
