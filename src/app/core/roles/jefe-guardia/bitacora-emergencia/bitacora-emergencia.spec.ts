import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BitacoraEmergencia } from './bitacora-emergencia';

describe('BitacoraEmergencia', () => {
  let component: BitacoraEmergencia;
  let fixture: ComponentFixture<BitacoraEmergencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BitacoraEmergencia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BitacoraEmergencia);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
