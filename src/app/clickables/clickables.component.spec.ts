import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClickablesComponent } from './clickables.component';

describe('ClickablesComponent', () => {
  let component: ClickablesComponent;
  let fixture: ComponentFixture<ClickablesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClickablesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ClickablesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
