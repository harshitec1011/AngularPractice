import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventExpComponent } from './event-exp.component';

describe('EventExpComponent', () => {
  let component: EventExpComponent;
  let fixture: ComponentFixture<EventExpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EventExpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EventExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
