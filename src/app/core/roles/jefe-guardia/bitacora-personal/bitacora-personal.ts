import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { jefeGuardiaService } from '../server/jefeGuadia.service';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-bitacora-personal',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
  MatAutocompleteModule,
MatTableModule
],
  templateUrl: './bitacora-personal.html',
  styleUrl: './bitacora-personal.css',
})
export class BitacoraPersonal 
  implements OnInit {
   // @ViewChild('input') input: ElementRef<HTMLInputElement>;
  private readonly http = inject(jefeGuardiaService);
 
  form!: FormGroup;
   
   voluntariosFiltrados!: any;
  voluntarios: any[] = [];     

  marcadoInrgeso=true;
  displayedColumns: string[] = [
    'nombre_voluntario', 
    'hora_ingreso_personal', 
    'hora_salida_personal', 
    'horas_totales'
  ];
   dataSource = new MatTableDataSource<any>([]);
  constructor(private fb: FormBuilder) {}
  totalHorasGeneral: number = 0;
  editarBool=false;
  ngOnInit(): void {
    // 3. Inicialización de los controles con sus validaciones
    this.initForm();
    this.listarTodoPersonal();
    
  }
   listarTodoPersonal() {
    this.http.listarTodoPersonal().subscribe(value => {
      console.log("---- mirate ",value);
      
      this.voluntarios = value;
      this.voluntariosFiltrados = value; // Al inicio son iguales
    });
  }

  filtrar(evento: Event) {
    const texto = (evento.target as HTMLInputElement).value.toLowerCase();
    
    this.voluntariosFiltrados = this.voluntarios.filter(v => 
      `${v.id_voluntario} ${v.nombre} ${v.apellido_paterno}`.toLowerCase().includes(texto)
    );
  }

  displayFn = (v: any) => v ? `[${v.id_voluntario}] ${v.nombre} ${v.apellido_paterno}` : '';


  private initForm(): void {
    this.form = this.fb.group({
      nombrePersona: ['', [Validators.required, Validators.minLength(3)]],
      horaIngreso : ['', [Validators.required]],
      horaSalida: [''] // Acepta de 8 a 10 dígitos numéricos
    });
  }

  // 4. Método opcional para procesar el envío de datos
  /*onSubmit(): void {
    if (this.form.valid) {
      console.log('Datos del formulario:', this.form.value);
      // Aquí realizarías la petición HTTP POST hacia tu backend (ej. http://localhost:3000/emergencia)
    } else {
      this.form.markAllAsTouched(); // Muestra los errores visuales en el HTML
    }
  }*/
  guardarIngreso():void{
    
      console.log('Datos ---del formulario:', this.form.value);
    const data={
      id_rol: this.form.value.nombrePersona.rolesTrayecto.reduce((max:any, actual:any) => actual.id_rolTrayecto > max.id_rolTrayecto ? actual : max).id_rol,
      d_voluntario: this.form.value.nombrePersona.id_voluntario,
      hora_ingreso_personal: this.form.value.horaIngreso ? new Date(`${new Date().toISOString().split('T')[0]}T${this.form.value.horaIngreso}:00Z`) : null, // Formato ISO: "2026-08-29T15:30:00.000Z"
      hora_salida_personal: null,
      id_modificacion: Number(localStorage.getItem('usuario'))
      
    }
    console.log("---",data);
    this.http.bitacoraPersonalCrear(data).subscribe({
      next: (value) => {
        console.log("muerreeee ---",value);
        this.marcadoInrgeso=false;
        this.form.reset(); 
        Swal.fire('Registra!', 'El registro fue exitoso.', 'success');
      },
      error:(err) =>  {
         Swal.fire('ERROR!', 'NO SE PUDO REGISTRAR.', 'error');
      }
    })
  }
  finalizar(){
    
      console.log('Datos del formulario:', this.form.value);
    const data={
      d_voluntario: this.form.value.id_voluntario,
      hora_salida_personal: this.form.value.horaSalida ? new Date(`${new Date().toISOString().split('T')[0]}T${this.form.value.horaSalida}:00Z`) : null,
      id_modificacion: Number(localStorage.getItem('usuario'))
    }
    console.log("---",data);
    
    this.http.bitacoraFinalizarPersonalCrear(data).subscribe({
      next: (value) => {
        console.log("muerreeee ---",value);
        this.marcadoInrgeso=false;
        this.form.reset(); 
      },
      error:(err) =>  {
        
      }
    })
  }
  verificarIngresoSalida(event: MatAutocompleteSelectedEvent){
     const voluntarioSeleccionado = event.option.value; // Esto recupera el objeto del voluntario
    
     this.http.verificarIngresoSalida(voluntarioSeleccionado.id_voluntario).subscribe({
      next: (value) => {
        console.log("muerreeee ---",value);
        if(value.estadoBitacora=='SALIDA'){
          this.marcadoInrgeso=false;
        }
         if(value.estadoBitacora=='NINGUNO'){
          this.marcadoInrgeso=true;
        }
      },
      error:(err) =>  {
        
      }
      
    })
    this.listarEstadoVoluntario(voluntarioSeleccionado.id_voluntario);
  }
  //-------------

  listarEstadoVoluntario(idv:any){
    const dato={
      id_voluntario:idv
    }
    this.http.listarVitacoraVoluntario(dato).subscribe({
      next: (value) => {
        console.log("muerreeee 11---",value);
       this.dataSource.data = value;
       this.calcularTotalHoras(value);
      },
      error:(err) =>  {
        
      }
      
    })
  }
   calcularTotalHoras(datos: any[]) {
    this.totalHorasGeneral = datos.reduce((acumulador, item) => acumulador + (item.horas_totales || 0), 0);
    
    // Opcional: Redondear a 2 decimales por si da números como 1.520000003
    this.totalHorasGeneral = Math.round(this.totalHorasGeneral * 100) / 100;
  }

}
