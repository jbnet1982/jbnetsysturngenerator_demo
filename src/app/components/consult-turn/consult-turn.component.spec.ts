import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultTurnComponent } from './consult-turn.component';

describe('ConsultTurnComponent', () => {
  let component: ConsultTurnComponent;
  let fixture: ComponentFixture<ConsultTurnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultTurnComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultTurnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
