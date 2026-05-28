import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioDescripcionComponent } from './inicio-descripcion.component';

describe('InicioDescripcionComponent', () => {
  let component: InicioDescripcionComponent;
  let fixture: ComponentFixture<InicioDescripcionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InicioDescripcionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InicioDescripcionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
