import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TurnstileWidget } from './turnstile-widget';

describe('TurnstileWidget', () => {
  let component: TurnstileWidget;
  let fixture: ComponentFixture<TurnstileWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurnstileWidget],
    }).compileComponents();

    fixture = TestBed.createComponent(TurnstileWidget);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
