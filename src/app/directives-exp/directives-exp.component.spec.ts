import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectivesExpComponent } from './directives-exp.component';

describe('DirectivesExpComponent', () => {
  let component: DirectivesExpComponent;
  let fixture: ComponentFixture<DirectivesExpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DirectivesExpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DirectivesExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
