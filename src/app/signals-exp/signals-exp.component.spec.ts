import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalsExpComponent } from './signals-exp.component';

describe('SignalsExpComponent', () => {
  let component: SignalsExpComponent;
  let fixture: ComponentFixture<SignalsExpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SignalsExpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SignalsExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
