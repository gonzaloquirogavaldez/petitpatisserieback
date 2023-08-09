import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CartAnimationComponent } from './cart-animation.component';

describe('CartAnimationComponent', () => {
  let component: CartAnimationComponent;
  let fixture: ComponentFixture<CartAnimationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CartAnimationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CartAnimationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
