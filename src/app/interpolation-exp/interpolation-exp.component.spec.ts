import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterpolationExpComponent } from './interpolation-exp.component';

describe('InterpolationExpComponent', () => {
  let component: InterpolationExpComponent;
  let fixture: ComponentFixture<InterpolationExpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InterpolationExpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InterpolationExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
