import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TargetaDeportistaComponent } from './targeta-deportista.component';

describe('TargetaDeportistaComponent', () => {
  let component: TargetaDeportistaComponent;
  let fixture: ComponentFixture<TargetaDeportistaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TargetaDeportistaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TargetaDeportistaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
