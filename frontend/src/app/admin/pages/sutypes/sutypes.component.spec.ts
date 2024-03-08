import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SutypesComponent } from './sutypes.component';

describe('SutypesComponent', () => {
  let component: SutypesComponent;
  let fixture: ComponentFixture<SutypesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SutypesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SutypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
