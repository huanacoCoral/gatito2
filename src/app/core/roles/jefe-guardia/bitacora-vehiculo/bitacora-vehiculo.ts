import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { jefeGuardiaService } from '../server/jefeGuadia.service';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import Swal from 'sweetalert2';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-bitacora-vehiculo',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTableModule,
    MatDatepickerModule,
  MatCardModule],
     providers: [
    provideNativeDateAdapter() // Proveedor oficial para que el calendario funcione sin configuraciones extras
  ],
  templateUrl: './bitacora-vehiculo.html',
  styleUrl: './bitacora-vehiculo.css',
})
export class BitacoraVehiculo implements OnInit {

  private readonly http = inject(jefeGuardiaService);
    form!: FormGroup;
    vehiculos: any[] = [];
    dataSource: any[] = [];
    vehiculoSeleccionado: any = null;
    displayedColumns: string[] = ['position','vehiculo','horaIngreso','horaSalida','opciones'];
hoy=new Date();
estado=false;
  constructor( private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm();
    this.listarVehiculos();
    //this.listarBitacoras();
  }


  private initForm(): void {
    this.form = this.fb.group({
      vehiculo: ['',Validators.required],
      horaIngreso: ['',Validators.required],
      horaSalida: [''],
      fechaBitacoraVehiculo: ['']
    });
  }


  // --------------------------------
  // LISTAR VEHICULOS
  // --------------------------------

  listarVehiculos() {
    this.http.listarVehiculos().subscribe({
      next: (value) => {
        console.log('VEHICULOS:',value);
        this.vehiculos = value;
      },
      error: (err) => {console.error('Error al listar vehículos:',err);
      }
    });
  }
//----
fechaBitacoraVehiculo(evento: any): void {
  const fechaSeleccionada = (evento.target as HTMLInputElement).value;
   console.log('Nueva fecha seleccionada:', fechaSeleccionada);
   this.listarBitacoras(fechaSeleccionada);
}
  // --------------------------------
  // LISTAR BITACORAS
  // --------------------------------

  listarBitacoras(fechaSeleccionada:any) {
    this.hoy=fechaSeleccionada;
    const dato={
      fecha_creacion:fechaSeleccionada
    }
    this.http.listarBitacorasVehiculo(dato).subscribe({
      next: (value) => {
        console.log('BITACORAS VEHICULO:', value);
        this.dataSource = value;
        console.log('BITACORAS VEHICULO:2222', this.dataSource);
      },
      error: (err) => {
        console.error('Error al listar bitácoras:', err);
      }

    });

  }


  // --------------------------------
  // SELECCIONAR VEHICULO
  // --------------------------------

  /*seleccionarVehiculo(event: any) {

    this.vehiculoSeleccionado =
      event.value;

    console.log(
      'Vehículo seleccionado:',
      this.vehiculoSeleccionado
    );

  }*/


  // --------------------------------
  // GUARDAR
  // --------------------------------

  guardar() {
    this.estado=false;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const vehiculo =this.form.value.vehiculo;
    const dato = {
      d_vehiculo: vehiculo.id_vehiculo,
      hora_ingreso_vehiculo: this.form.value.horaIngreso,
      hora_salida_vehiculo: this.form.value.horaSalida,
      id_modificacion: Number(localStorage.getItem('usuario'))
    };
    console.log('DATOS A GUARDAR:', dato);
    this.http.crearBitacoraVehiculo(dato)
      .subscribe({
        next: (value) => {

          console.log('Bitácora creada:', value);
          Swal.fire('¡Guardado!','La bitácora del vehículo fue registrada.','success');
         // this.listarBitacoras();
          this.form.reset();
           this.listarBitacoras(new Date());

        },
        error: (err) => {
          console.error('Error al guardar:', err);
          Swal.fire('Error','No se pudo registrar la bitácora.','error'
          );
        }

      });

  }


  // --------------------------------
  // EDITAR
  // --------------------------------
/*
 editar(element: any) {
    console.log('EDITAR:', element);
    this.form.patchValue({
      vehiculo:
        element.vehiculo,
      horaIngreso:
        this.convertirHora(
          element.hora_ingreso_vehiculo
        ),

      horaSalida:
        this.convertirHora(
          element.hora_salida_vehiculo
        )

    });


    this.vehiculoSeleccionado = element.vehiculo;
      this.form.get('vehiculo')?.disable();
    this.form.patchValue({
      id_bitacora_vehiculo:
        element.id_bitacora_vehiculo

    });

  }
*/

  // --------------------------------
  // CONVERTIR FECHA A HH:mm
  // --------------------------------

  convertirHora(valor: any): string {

    if (!valor) {
      return '';
    }
    const fecha = new Date(valor);
    const horas = String(fecha.getHours() ).padStart(2, '0');
    const minutos =String(fecha.getMinutes()).padStart(2, '0');
    return `${horas}:${minutos}`;

  }


  // --------------------------------
  // ELIMINAR
  // --------------------------------

  eliminarBitacora(row: any) {
    const nombreVehiculo =
      row.vehiculo?.ingreso?.nombre || `vehículo ${row.d_vehiculo}`;
    Swal.fire({
      title: '¿Eliminar registro?',
      text: `¿Está seguro de eliminar la bitácora de ${nombreVehiculo}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText:'Sí, eliminar',
      cancelButtonText:'Cancelar',
      confirmButtonColor:'#d33',
      cancelButtonColor:'#3085d6'

    }).then((result) => {

      if (
        result.isConfirmed
      ) {
        const dato = {
          id_bitacora_vehiculo:row.id_bitacora_vehiculo,
          id_modificacion:Number( localStorage.getItem( 'usuario'))
        };

        this.http.eliminarBitacoraVehiculo(dato)
          .subscribe({
            next: () => {
              Swal.fire('¡Eliminado!',  'El registro ha sido eliminado.',  'success'
              );
              this.listarBitacoras(this.hoy);
            },
            error: (err) => {
              console.error('Error al eliminar:', err);
              Swal.fire('Error','No se pudo eliminar el registro.','error'
              );

            }

          });

      }

    });

  }
  revisar(){
    this.estado=!this.estado;
    console.log("estadddoo ",this.estado);
    
    if(this.estado){
      return;
    }
    const vehiculo =this.form.value.vehiculo;
    const dato = {
      id_vehiculo: vehiculo.id_vehiculo,
    }
    this.http.listarBitacoraVehiculo(dato)
      .subscribe({
        next: (value) => {
          console.log("---12",value);
          
          this.dataSourceB.data = value;
    this.calcularSumaHoras(value);
        },
        error: (err) => {
         
        }

      });
  }
  displayedColumnsB: string[] = [
    'id_vehiculo', 
    'kilometrajeUtilizado',
    'hora_ingreso_vehiculo', 
    'hora_salida_vehiculo', 
    'horas_totales'
  ];

  dataSourceB = new MatTableDataSource<any>([]);
  totalHorasVehiculos: number = 0;
  calcularSumaHoras(datos: any[]) {
    this.totalHorasVehiculos = datos.reduce((acumulador, item) => acumulador + (item.horas_totales || 0), 0);
    this.totalHorasVehiculos = Math.round(this.totalHorasVehiculos * 100) / 100;
  }
}