import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicStylingExpComponent } from './dynamic-styling-exp.component';

describe('DynamicStylingExpComponent', () => {
  let component: DynamicStylingExpComponent;
  let fixture: ComponentFixture<DynamicStylingExpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicStylingExpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DynamicStylingExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
