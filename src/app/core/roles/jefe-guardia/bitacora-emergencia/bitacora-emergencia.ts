import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { jefeGuardiaService } from '../server/jefeGuadia.service';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import Swal from 'sweetalert2';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-bitacora-emergencia',
  standalone: true, 
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
  MatAutocompleteModule,
  MatDatepickerModule,
  MatSelectModule,
  MatTableModule,
  MatCardModule  
  ],
  providers: [
    provideNativeDateAdapter() // Proveedor oficial para que el calendario funcione sin configuraciones extras
  ],
  templateUrl: './bitacora-emergencia.html',
  styleUrl: './bitacora-emergencia.css',
})
export class BitacoraEmergencia  implements OnInit {
   // @ViewChild('input') input: ElementRef<HTMLInputElement>;
  private readonly http = inject(jefeGuardiaService);
 
  form!: FormGroup;
  formA!: FormGroup;
   
   voluntariosFiltrados!: any;
  voluntarios: any[] = [];     

  marcadoInrgeso=true;
  variableEmergencia:any[] = [];
  displayedColumns: string[] = ['position', 'nombre', 'emergencia', 'horaIngreso','horaSalida','opciones'];
  dataSource!:any;
  hoy=new Date();
  displayedColumnsB: string[] = [
    'nombre_voluntario', 
    'nombre_emergencia',
    'hora_ingreso_emergencia', 
    'hora_salida_emergencia', 
    'horas_totales'
  ];
  dataSourceB = new MatTableDataSource<any>([]);
  totalHorasEmergencias: number = 0;
  opcion=0;
  editarBool=false;
  id_bitacor=0;
  idroleditar: number = 0;
  opcionSeleccionar: 'buscarFecha'|'buscarNombre'|'crear' ='crear'
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // 3. Inicialización de los controles con sus validaciones
    this.initForm();
    this.listarTodoPersonal();
  }
  private initForm(): void {
    this.form = this.fb.group({
      nombrePersona: ['', [Validators.required]],
      fechaEmergencia:['', [Validators.required]],
      nombreEmergencia: ['', [Validators.required]],
      horaIngreso : ['', [Validators.required]],
      horaSalida: [''], // Acepta de 8 a 10 dígitos numéricos
      fechaBitacoraEmergencia: [''],
      controlBuscar:[''],
    });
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
  
  verificarIngresoSalida(event: MatAutocompleteSelectedEvent){
     const voluntarioSeleccionado = event.option.value; // Esto recupera el objeto del voluntario
    
     this.http.verificarIngresoSalida(voluntarioSeleccionado.id_voluntario).subscribe({
      next: (value) => {
        console.log("muerreeee --1-",value);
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
  }

   //-------------

onFechaCambiada(evento: any): void {
  this.hoy=evento;
  const fechaSeleccionada = (evento.target as HTMLInputElement).value;
   console.log('Nueva fecha seleccionada:', fechaSeleccionada);
   
   this.listarEmergencias(fechaSeleccionada);
}
  listarEmergencias(fecha: any){
    console.log('listamosss');
    
    this.hoy=fecha;
    this.http.listarEmergenciasBitacora({fecha_consulta:fecha}).subscribe({
      next: (value) => {
        console.log("muerreeee ---fecha te declaro la guerra ",value);
       this.variableEmergencia=value;
      },
      error:(err) =>  {
        
      }
    })

  }
  guardarIngreso(){
    const dato={
      id_rol: this.form.value.nombrePersona.rolesTrayecto.reduce((max:any, actual:any) => actual.id_rolTrayecto > max.id_rolTrayecto ? actual : max).id_rol,
      d_voluntario: this.form.value.nombrePersona.id_voluntario,
      d_emergencia: this.form.value.nombreEmergencia.id_emergencia,
      hora_ingreso_emergencia:  this.form.value.horaIngreso,
      hora_salida_emergencia: this.form.value.horaSalida,
      id_modificacion: Number(localStorage.getItem('usuario'))
        }
    this.http.crearBitacorasEmergencia(dato).subscribe({
      next: (value) => {
       console.log("muerreeee ---fecha te declaro la guerra ",value);
        Swal.fire('EXITO!', 'El registro fue exitoso.', 'success');
        this.form.get('fechaBitacoraEmergencia')?.setValue(new Date());
        this.form.reset();
        //this.onFechaCambiada(this.form.value.fechaBitacoraEmergencia);
         this.listarEmergencias(new Date());
      // this.variableEmergencia=value;
      },
      error:(err) =>  {
        Swal.fire('ERROR!', 'NO SE PUDO REGISTRAR.', 'error');
      }
    })
      
  }
  fechaBitacoraEmer(valor:any){
    let fecha=(valor.target as HTMLInputElement).value;
    this.listarFecha(fecha);
  }
  listarFecha(fecha:any){
    this.http.listarBitacorasFecha({fecha_consulta:fecha}).subscribe({
      next: (value) => {
        console.log("muerreeee ---fecha te declaro la guerra1 ",value);
       this.dataSource=value;
      },
      error:(err) =>  {
        
      }
    })
  }
  editar(element:any){
    this.editarBool=true;
    console.log("---",element);
    
    //this.form.value.nombrePersona.set(element.d_voluntario);SDFSD
    //this.form.value.nombrePersona.set(element.d_voluntario);

    //------------------------------------------------
    console.log("Datos recibidos para editar:", element);


  // Opción A: Rellenar controles específicos uno por uno
  this.form.get('fechaEmergencia')?.setValue(element.emergencia.fecha_modificacion);
  //this.form.get('nombreEmergencia')?.setValue(element.emergencia); // o element.voluntario.id_voluntario
 // this.form.get('nombreEmergencia')?.setValue(element.emergencia);
    this.idroleditar = element.id_rol;
  this.listarEmergencias(element.emergencia.fecha_modificacion);
  this.form.get('nombreEmergencia')?.setValue(element.emergencia);
  const horaIngreso = element.hora_ingreso_emergencia ? element.hora_ingreso_emergencia.split('T')[1]?.substring(0, 5) : null;
  const horaSalida = element.hora_salida_emergencia ? element.hora_salida_emergencia.split('T')[1]?.substring(0, 5) : null;

// Asigna los valores limpios al formulario
this.form.get('horaIngreso')?.setValue(horaIngreso); // Resultado: "12:00"
this.form.get('horaSalida')?.setValue(horaSalida);
  
  // Si necesitas mostrar el nombre del voluntario en un input/select:
  this.form.get('nombrePersona')?.setValue(element.voluntario); 

  // Para las horas (si tus inputs son de tipo datetime-local, a veces requieren recortar el string)
  if (element.hora_ingreso_emergencia) {
    const horaIngreso = element.hora_ingreso_emergencia.substring(0, 16); // '2026-08-30T03:43'
    this.form.get('hora_ingreso')?.setValue(horaIngreso);
  }
  if (element.hora_salida_emergencia) {
    const horaSalida = element.hora_salida_emergencia.substring(0, 16);
    this.form.get('hora_salida')?.setValue(horaSalida);
  }
  this.id_bitacor=element.id_bitacora_emergencia;
  this.opcionSeleccionar='crear';
  }
  eliminarBitacorasFecha(row:any){
    // 1. Obtenemos el nombre de manera segura por si el arreglo viene vacío
  const nombreEmergencia = row.emergencia?.tiposEmergencia?.[0]?.tipoEmergencia?.nombre || 'esta emergencia';

  // 2. Configuramos SweetAlert para confirmar la acción
  Swal.fire({
    title: '¿Eliminar registro?',
    text: `¿Está seguro de eliminar ${nombreEmergencia}?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6'
  }).then((result) => {
    if (result.isConfirmed) {  
      const dato = {
        id_bitacora_emergencia: row.id_bitacora_emergencia,
        id_modificacion: Number(localStorage.getItem('usuario')) // Corregido: Se quitó el ';' interno
      };
      this.http.eliminarBitacorasFecha(dato).subscribe({
        next: (value) => {
          console.log("Registro eliminado con éxito:", value);
          Swal.fire('¡Eliminado!', 'El registro ha sido eliminado.', 'success');
           this.listarFecha(this.hoy);
          // Aquí deberías llamar a tu función de listar() para refrescar la tabla
        },
        error: (err) => {
          console.error("Error al eliminar:", err);
          Swal.fire('Error', 'No se pudo eliminar el registro.', 'error');
        }
      });

    }
  });
  }
  //--------------
  voluntariosFiltradosBuscar:any;
   filtrarBuscar(evento: Event) {

    const texto = (evento.target as HTMLInputElement).value.toLowerCase();
    
    this.voluntariosFiltradosBuscar = this.voluntarios.filter(v => 
      `${v.id_voluntario} ${v.nombre} ${v.apellido_paterno}`.toLowerCase().includes(texto)
    );
  }
  

  displayFnBuscar = (v: any) => v ? `[${v.id_voluntario}] ${v.nombre} ${v.apellido_paterno}` : '';
  
   verificarIngresoBuscar(event: MatAutocompleteSelectedEvent){
    console.log("estamos buscado***********");
    
     const voluntarioSeleccionado = event.option.value; // Esto recupera el objeto del voluntario
    const dato={
      d_voluntario:voluntarioSeleccionado.id_voluntario
    }
     this.http.bitacoraListaEmergencia(dato).subscribe({
      next: (value) => {
        console.log("----",value);
         this.dataSourceB.data = value;
        this.calcularSumaHoras(value);
      },
      error:(err) =>  {
        
      }
    })
  }
  calcularSumaHoras(datos: any[]) {
    this.totalHorasEmergencias = datos.reduce((acumulador, item) => acumulador + (item.horas_totales || 0), 0);
    this.totalHorasEmergencias = Math.round(this.totalHorasEmergencias * 100) / 100;
  }
compararEmergencias(o1: any, o2: any): boolean {//------------ creo que sirve verificar  
  // Compara por el ID único de la emergencia
  return o1 && o2 ? o1.id_emergencia === o2.id_emergencia : o1 === o2;
}
editarIngreso(){
  console.log("-----+ --- ");
  //const bita=this.id_bitacor;
  //console.log("-----+ bita ",bita);
  //this.form.value.nombrePersona.rolesTrayecto.reduce((max:any, actual:any) => actual.id_rolTrayecto > max.id_rolTrayecto ? actual : max).id_rol;
  //this.editarBool=false;
  console.log("-----+ bit--a ",this.form.value.nombrePersona.rolesTrayecto);
  const dato={
        id_bitacora_emergencia: this.id_bitacor, ///recupera datos correctos
        id_rol: this.idroleditar,
        d_voluntario: this.form.value.nombrePersona.id_voluntario,
        d_emergencia: this.form.value.nombreEmergencia.id_emergencia,
        hora_ingreso_emergencia:  this.form.value.horaIngreso,
        hora_salida_emergencia: this.form.value.horaSalida,
        id_modificacion: Number(localStorage.getItem('usuario'))
      }
        console.log("---",dato);
        
  this.http.emergenciaEditar(dato).subscribe(value => {
      console.log("---- mirate -- me edite ",value);
      this.form.reset();
      this.editarBool=false;
     // this.voluntarios = value;
      //this.voluntariosFiltrados = value; // Al inicio son iguales
    });
}
cancelar(){
  this.editarBool=false;
  this.form.reset();
  this.id_bitacor=0;
}
elegirOpcion(valor:'buscarFecha'|'buscarNombre'|'crear' ){
  this.opcionSeleccionar=valor;
}
}
