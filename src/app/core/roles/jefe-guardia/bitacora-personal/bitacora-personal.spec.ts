import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BitacoraPersonal } from './bitacora-personal';

describe('BitacoraPersonal', () => {
  let component: BitacoraPersonal;
  let fixture: ComponentFixture<BitacoraPersonal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BitacoraPersonal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BitacoraPersonal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
