
import { AfterViewInit, Component, inject, Input, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import PersonalForm from '../personal-form/personal-form';
import { PersonalService } from '../../personal.service';
import { VerDatosTs } from '../ver-datos.ts/ver-datos.ts';
import Swal from 'sweetalert2';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { CommonModule } from '@angular/common';
export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}



@Component({
  selector: 'app-personal-list',
  imports: [MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    CommonModule,
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatSortModule, MatPaginatorModule
  ],
  templateUrl: './personal-list.html',
  styleUrl: './personal-list.css',
})
export default class PersonalList implements OnInit, AfterViewInit {
  @Input() tipoRol: string = '';
  readonly http = inject(PersonalService)
  tipo: string = '';
  displayedColumns: string[] = [
    'position',
    'nombre',
    //'apellido_materno', 
    //'apellido_paterno', 
    'ci',
    //'correo_personal',
    'direccion',
    'estado',
    //'fecha_ingreso',
    //'fecha_nacimiento',
    //'id_voluntario',
    //'nombre',
    //'observaciones',
    'sexo',
    //'telefono',
    //'telefono_emergencia'
    'opciones'
  ];
  todoPersonal: any;
  dataSource = new MatTableDataSource<any>([]);;
  readonly _http = inject(PersonalService);

  //------------------------------
  //------------------------------
  ngOnInit() {
    console.log('Tipo recibido:', this.tipoRol);
    if (this.tipoRol) {
      this.tipoRol = this.tipoRol
    } else {

      this.tipoRol = 'personal'
    }

    this.listar();
    this.listarDeBaja();
  }

  listar() {
    this._http.listarTodoPersonal().subscribe({
      next: (res: any) => {
        this.dataSource.data = res;
        this.todoPersonal = res;
        console.log(res, "ooooo");

      },
      error: (err) => console.error(err)
    }
    )
  }
  listarDeBaja() {
    this.http.listarDeBaja().subscribe({
      next: (res: any) => {
        // prueba
        console.log("----somo un estorbo--",res);
        
        this.dataSourceDeBaja.data = res;
        
        console.log(res, "ooo.o..........de baja.olista baja");
          setTimeout(() => {
        this.dataSourceDeBaja.paginator = this.paginatorDeBaja;
        this.dataSourceDeBaja.sort = this.sortDeBaja;
      });
      },
      error: (err) => console.error(err)
    })
    
  }
  private _formBuilder = inject(FormBuilder);
  firstFormGroup = this._formBuilder.group({

  });
  secondFormGroup = this._formBuilder.group({

  });

  //solo ver de baja
  displayedColumnsDeBaja: string[] = ['id', 'name', 'progress', 'fruit'];
  dataSourceDeBaja = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginatorDeBaja!: MatPaginator;
  @ViewChild(MatSort) sortDeBaja!: MatSort;



  ngAfterViewInit() {
    this.dataSourceDeBaja.paginator = this.paginatorDeBaja;
    this.dataSourceDeBaja.sort = this.sortDeBaja;
  }

  applyFilterDeBaja(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSourceDeBaja.filter = filterValue.trim().toLowerCase();

    if (this.dataSourceDeBaja.paginator) {
      this.dataSourceDeBaja.paginator.firstPage();
    }
  }


  //

  readonly dialog = inject(MatDialog);
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    console.log(this.dataSource.filter, "qqqq");

  }
  agregarNuevo() {
    const dialogRef = this.dialog.open(PersonalForm, {
      data: { name: "this.name()", animal: "this.animal()" },
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      /*Swal.fire({
      title: 'Creacion de voluntario',
      text: 'Creacion correcta',
      icon: 'success',
      confirmButtonText: 'Aceptar'
    });*/
      this.listar();

    });

  }
  respuestaDatos = '';
  verDatos(datos: any) {
    console.log("datos", datos);
    const dialogRef = this.dialog.open(VerDatosTs, {
      data: { datos: datos, animal: 'this.animal()' },
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      /*if (result !== undefined) {
        this.respuestaDatos=result;
      }*/
    });
  }
  editar(row: any) {
    console.log("datos a enviar: ", row);

    const dialogRef = this.dialog.open(PersonalForm, {
      data: { datos: row, tipo: "editar" },
    });

    dialogRef.afterClosed().subscribe(result => {
      this.listar();
    });
  }
  eliminar(row: any) {
    const envioDato = {
      ...row,
      id_modificacion: Number(localStorage.getItem('usuario'))
    }
    console.log("eliminar---row", envioDato);
    this.http.eliminar(envioDato).subscribe({
      next: (res: any) => {
        console.log('respuestaaaa ', res);
        this.listar();
        this.listarDeBaja();
      },
      error: (err: any) => {
        console.error("error", err);
        const mensajeError = err.error?.message || 'Error desconocido';
        const detalleTecnico = err.error?.detail || '';
        Swal.fire({
          icon: 'error',
          title: 'Hubo un problema',
          text: mensajeError,
          footer: `<span>${detalleTecnico}</span>` // Para ver el error técnico en pequeñito
        })
      }
    })
    Swal.fire({
      title: 'Actualizacion correcta',
      text: 'Se dio de baja al voluntario' + row.nombre + row.apellido_paterno,
      icon: 'success',
      confirmButtonText: 'Aceptar'
    });
  }
  activar(row: any) {
    const envioDato = {
      ...row,
      id_modificacion: Number(localStorage.getItem('usuario'))
    }
    console.log("eliminar---row", envioDato);
    this.http.activar(envioDato).subscribe({
      next: (res: any) => {
        console.log('respuestaaaa ', res);
        this.listar();
        this.listarDeBaja();
      },
      error: (err: any) => {
        console.error("error", err);
        const mensajeError = err.error?.message || 'Error desconocido';
        const detalleTecnico = err.error?.detail || '';
        Swal.fire({
          icon: 'error',
          title: 'Hubo un problema',
          text: mensajeError,
          footer: `<span>${detalleTecnico}</span>` // Para ver el error técnico en pequeñito
        })
      }
    })
    Swal.fire({
      title: 'Actualizacion correcta',
      text: 'Se activo al voluntario' + row.nombre + row.apellido_paterno,
      icon: 'success',
      confirmButtonText: 'Aceptar'
    });
  }
  maquinista(row: any) {
    Swal.fire({
      title: 'Datos del Maquinista',
      html: `
      <input id="licencia" class="swal2-input" placeholder="Tipo de Licencia">
      <input id="fecha" type="date" class="swal2-input" placeholder="Fecha de asignación">
    `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Guardar',
      preConfirm: () => {
        const licencia = (document.getElementById('licencia') as HTMLInputElement).value;
        const fecha = (document.getElementById('fecha') as HTMLInputElement).value;
        const datos = {
          "id_voluntario": row.id_voluntario,
          "tipoLicencia": licencia,
          "fecha": fecha,
          "id_modificacion": Number(localStorage.getItem('usuario'))
        }
        console.log(datos, "-----");
        this._http.crearMaquinista(datos).subscribe({
          next: (value) => {
            this.listar();
          },
        })
        if (!licencia || !fecha) {
          Swal.showValidationMessage('Por favor llena ambos campos');
        }
        return { licencia, fecha };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        console.log('Datos capturados:', result.value);
      }
    });


  }
  editarMaquinista(row: any) {


    Swal.fire({
      title: 'Datos del Maquinista',
      html: `
      <input id="licencia" class="swal2-input" placeholder="Tipo de Licencia">
      <input id="fecha" type="date" class="swal2-input" placeholder="Fecha de asignación">
    `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Guardar',
      preConfirm: () => {
        const licencia = (document.getElementById('licencia') as HTMLInputElement).value;
        const fecha = (document.getElementById('fecha') as HTMLInputElement).value;
        const datos = {
          // id_voluntario: row.id_voluntario,
          tipoLicencia: licencia,
          fecha: fecha, // '2023-10-25'
          id_modificacion: Number(localStorage.getItem('usuario'))
        };

        console.log(datos, "-----");

        this._http.editarMaquinista(row.id_voluntario, datos).subscribe({
          next: (value) => {
            this.listar();
          },
        })
        if (!licencia || !fecha) {
          Swal.showValidationMessage('Por favor llena ambos campos');
        }
        return { licencia, fecha };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        console.log('Datos capturados:', result.value);
        // Aquí llamas a tu servicio para guardar en la base de datos
      }
    });
    console.log(row, "---------");

  }
  bajaMaquinista(row: any) {

    this.http.bajaMaquinista(row.id_voluntario, { id_modificacion: Number(localStorage.getItem('usuario')) }).subscribe({
      next: (value) => {
        console.log(value);
        this.listar();
      },
      error(err) {
        console.error("error al dar de baja", err);

      },
    })
  }
  maquinistaVolverActivar(row: any) {

    Swal.fire({
      title: 'Datos del Maquinista',
      html: `
      <input id="licencia" class="swal2-input" placeholder="Tipo de Licencia">
      <input id="fecha" type="date" class="swal2-input" placeholder="Fecha de asignación">
    `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Guardar',
      preConfirm: () => {
        const licencia = (document.getElementById('licencia') as HTMLInputElement).value;
        const fecha = (document.getElementById('fecha') as HTMLInputElement).value;
        const datos = {
          // id_voluntario: row.id_voluntario,
          tipoLicencia: licencia,
          fecha: fecha, // '2023-10-25'
          id_modificacion: Number(localStorage.getItem('usuario'))
        };

        console.log(datos, "-----");

        this._http.maquinistaVolverActivar(row.id_voluntario, datos).subscribe({
          next: (value) => {
            this.listar();
          },
        })
        if (!licencia || !fecha) {
          Swal.showValidationMessage('Por favor llena ambos campos');
        }
        return { licencia, fecha };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        console.log('Datos capturados:', result.value);
        // Aquí llamas a tu servicio para guardar en la base de datos
      }
    });

  }
  popupWin: any;
  imprimir() {
    console.log("----", this.todoPersonal);
    const voluntarios = this.todoPersonal
    this.popupWin = window.open(
      '',
      '_blank',
      'top=0,left=0,height=100%,width=auto'
    );

    const fecha = new Date().toLocaleDateString();

    let html = `
  <html>

  <head>
    <title>Reporte Personal</title>

    <style>

      body{
        font-family: Arial, Helvetica, sans-serif;
        padding:20px;
        color:#222;
      }

      .titulo{
        text-align:center;
        margin-bottom:30px;
      }

      .titulo h1{
        margin:0;
        color:#c62828;
      }

      .subtitulo{
        color:gray;
        font-size:14px;
      }

      .card{
        border:1px solid #ddd;
        border-radius:10px;
        margin-bottom:25px;
        padding:20px;
      }

      .nombre{
        font-size:22px;
        font-weight:bold;
        color:#b71c1c;
        margin-bottom:10px;
      }

      table{
        width:100%;
        border-collapse: collapse;
        margin-top:10px;
      }

      td,th{
        border:1px solid #ccc;
        padding:8px;
        font-size:13px;
      }

      th{
        background:#f5f5f5;
      }

      .section{
        margin-top:15px;
      }

      .badge{
        display:inline-block;
        background:#c62828;
        color:white;
        padding:4px 10px;
        border-radius:20px;
        margin:2px;
        font-size:12px;
      }

      .footer{
        margin-top:40px;
        text-align:center;
        color:gray;
        font-size:12px;
      }

      @media print{
        button{
          display:none;
        }
      }

    </style>
  </head>

  <body>

  <div class="titulo">
    <h1>CUERPO DE BOMBEROS</h1>
    <div class="subtitulo">
      Reporte de Personal Voluntario
    </div>

    <div class="subtitulo">
      Fecha: ${fecha}
    </div>

    <br>

    <button onclick="window.print()">
      Imprimir
    </button>
  </div>
  `;
    voluntarios.forEach((v: any) => {

      const roles = v.rolesTrayecto
        ?.map((r: any) => `<span class="badge">${r.rol.nombre}</span>`)
        .join('');

      const cargos = v.cargosTrayecto
        ?.map((c: any) => `<span class="badge">${c.cargo.nombre}</span>`)
        .join('');

      const turnos = v.turnosTrayecto
        ?.map((t: any) =>
          `
      <tr>
        <td>${t.turno.nombre}</td>
        <td>${t.dia}</td>
        <td>${new Date(t.fechaInicio).toLocaleDateString()}</td>
        <td>${new Date(t.fechaFin).toLocaleDateString()}</td>
      </tr>
      `
        ).join('');

      html += `

  <div class="card">

    <div class="nombre">
      ${v.nombre} ${v.apellido_paterno} ${v.apellido_materno}
    </div>

    <table>
      <tr>
        <th>CI</th>
        <td>${v.ci}</td>

        <th>Sexo</th>
        <td>${v.sexo}</td>
      </tr>

      <tr>
        <th>Teléfono</th>
        <td>${v.telefono}</td>

        <th>Emergencia</th>
        <td>${v.telefono_emergencia}</td>
      </tr>

      <tr>
        <th>Correo</th>
        <td colspan="3">${v.correo_personal}</td>
      </tr>

      <tr>
        <th>Dirección</th>
        <td colspan="3">${v.direccion}</td>
      </tr>

      <tr>
        <th>Estado</th>
        <td>${v.estado}</td>

        <th>Usuario</th>
        <td>${v.usuario?.email || 'Sin usuario'}</td>
      </tr>
    </table>

    <div class="section">
      <strong>Roles:</strong><br>
      ${roles || 'Sin roles'}
    </div>

    <div class="section">
      <strong>Cargos:</strong><br>
      ${cargos || 'Sin cargos'}
    </div>

    <div class="section">
      <strong>Turnos:</strong>

      <table>
        <tr>
          <th>Turno</th>
          <th>Día</th>
          <th>Inicio</th>
          <th>Fin</th>
        </tr>

        ${turnos || ''}
      </table>
    </div>

  </div>
  `;
    });
    html += `
  <div class="footer">
    Sistema de Gestión de Bomberos Voluntarios
  </div>

  </body>
  </html>
`;

    this.popupWin.document.open();
    this.popupWin.document.write(html);
    this.popupWin.document.close();
  }
  inactivar(elemet: any) {
    console.log("----12----", elemet);

    const dato = {
      id_voluntario: elemet.id_voluntario,
      id_modificacion: Number(localStorage.getItem('usuario')),
    }
    this.http.inactivar(dato).subscribe({
      next(value) {
        console.log("se inactivo ");

      },
    })

  }
  eliminarLogico(element: any) {
    const dato = {
      id_voluntario: element.id_voluntario,
      id_modificacion: Number(localStorage.getItem('usuario')),
    }
    this.http.eliminarLogico(dato).subscribe({
      next(value) {
        console.log("se inactivo ");

      },
    })
  }
}
