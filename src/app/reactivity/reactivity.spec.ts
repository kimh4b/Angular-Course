import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Reactivity } from './reactivity';

describe('Reactivity', () => {
  let component: Reactivity;
  let fixture: ComponentFixture<Reactivity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reactivity],
    }).compileComponents();

    fixture = TestBed.createComponent(Reactivity);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
