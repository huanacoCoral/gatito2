import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { NgModule } from '@angular/core';
import { getTestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from '@angular/platform-browser/testing';
import { provideRouter } from '@angular/router';

const dialogData = {
  animal: null,
  data: {},
  datos: {
    apellido_materno: '',
    apellido_paterno: '',
    cargosTrayecto: [],
    ci: '',
    correo_personal: '',
    direccion: '',
    estado: '',
    fecha_ingreso: null,
    fecha_nacimiento: null,
    id_voluntario: 0,
    maquinista: null,
    nombre: '',
    observaciones: '',
    rolesTrayecto: [],
    sexo: '',
    telefono: '',
    telefono_emergencia: '',
    turnosTrayecto: [],
    usuario: null,
  },
  fecha: new Date().toISOString(),
  informes: [],
  nombre: '',
  recepciones: [],
  tipo: '',
  tiposEmergencia: [],
  vehiculo: {
    id_vehiculo: 0,
    kilometrajeUtilizado: 0,
  },
  vehiculos: [],
  voluntario: {
    apellido_materno: '',
    apellido_paterno: '',
    ci: '',
    nombre: '',
  },
};

@NgModule({
  imports: [BrowserTestingModule],
  providers: [
    provideHttpClient(),
    provideHttpClientTesting(),
    provideRouter([]),
    provideNoopAnimations(),
    { provide: MAT_DIALOG_DATA, useValue: dialogData },
    { provide: MatDialogRef, useValue: { close: () => undefined } },
  ],
})
class GlobalTestModule {}

getTestBed().initTestEnvironment(GlobalTestModule, platformBrowserTesting(), {
  errorOnUnknownElements: true,
  errorOnUnknownProperties: true,
});
