import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TitleStoreComponent } from './title-store.component';

describe('TitleStoreComponent', () => {
  let component: TitleStoreComponent;
  let fixture: ComponentFixture<TitleStoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TitleStoreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TitleStoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
