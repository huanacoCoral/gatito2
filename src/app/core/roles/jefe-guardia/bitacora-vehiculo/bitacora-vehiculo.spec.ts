import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BitacoraVehiculo } from './bitacora-vehiculo';

describe('BitacoraVehiculo', () => {
  let component: BitacoraVehiculo;
  let fixture: ComponentFixture<BitacoraVehiculo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BitacoraVehiculo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BitacoraVehiculo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
