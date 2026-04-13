import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoutingExpComponent } from './routing-exp.component';

describe('RoutingExpComponent', () => {
  let component: RoutingExpComponent;
  let fixture: ComponentFixture<RoutingExpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RoutingExpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RoutingExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
