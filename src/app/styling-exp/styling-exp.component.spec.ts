import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StylingExpComponent } from './styling-exp.component';

describe('StylingExpComponent', () => {
  let component: StylingExpComponent;
  let fixture: ComponentFixture<StylingExpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StylingExpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StylingExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
