import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EffectExpComponent } from './effect-exp.component';

describe('EffectExpComponent', () => {
  let component: EffectExpComponent;
  let fixture: ComponentFixture<EffectExpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EffectExpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EffectExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
