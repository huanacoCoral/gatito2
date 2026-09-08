import { Routes } from "@angular/router";

export const jefeGuardia: Routes = [
    {
    path: '',                                // ruta vacía
    loadComponent: () =>
      import('../jefe-guardia/personal/personal').then(m=>m.Personal)
    },
    {
    path: 'personal',                                // ruta vacía
    loadComponent: () =>
      import('../jefe-guardia/personal/personal').then(m=>m.Personal)
    },
    {
    path: 'material',                                // ruta vacía
    loadComponent: () =>
      import('../jefe-guardia/material/material').then(m=>m.Material)
    },
    {
    path: 'horarios',                                // ruta vacía
    loadComponent: () =>
      import('../jefe-guardia/horarios/horarios').then(m=>m.Horarios)
    },
    {
      path: 'emergencia',                                // ruta vacía
    loadComponent: () =>
      import('../jefe-guardia/emergencia/emergencia').then(m=>m.Emergencia)
    },
    
    {
      path: 'bitacora-emergencia',                                // ruta vacía
    loadComponent: () =>
      import('../jefe-guardia/bitacora-emergencia/bitacora-emergencia').then(m=>m.BitacoraEmergencia)
    },
    {
      path: 'bitacora-personal',                                // ruta vacía
    loadComponent: () =>
      import('../jefe-guardia/bitacora-personal/bitacora-personal').then(m=>m.BitacoraPersonal)
    },
    {
      path: 'bitacora-vehiculo',                                // ruta vacía
    loadComponent: () =>
      import('../jefe-guardia/bitacora-vehiculo/bitacora-vehiculo').then(m=>m.BitacoraVehiculo)
    },


]