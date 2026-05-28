import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeportistaSectionComponent } from './deportista-section.component';

describe('DeportistaSectionComponent', () => {
  let component: DeportistaSectionComponent;
  let fixture: ComponentFixture<DeportistaSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeportistaSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeportistaSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
