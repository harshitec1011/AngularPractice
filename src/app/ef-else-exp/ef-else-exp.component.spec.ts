import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EfElseExpComponent } from './ef-else-exp.component';

describe('EfElseExpComponent', () => {
  let component: EfElseExpComponent;
  let fixture: ComponentFixture<EfElseExpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EfElseExpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EfElseExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
