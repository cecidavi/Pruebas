import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { EmpleadoService } from '../services/empleado.service';
import { Empleado } from '../services/empleado.model';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './empleados.component.html',
  styleUrls: ['./empleados.component.scss']
})
export class EmpleadosComponent {
  private api = inject(EmpleadoService);
  private fb = inject(FormBuilder);

  empleados = signal<Empleado[]>([]);
  formVisible = false;
  editandoId: number | null = null;

  form: FormGroup = this.fb.group({
    nombre: [''],
    apellido: [''],
    email: [''],
    puesto: [''],
    fecha_ingreso: [''],
    activo: [true]
  });

  constructor() { this.refrescar(); }

  refrescar() {
    this.api.list().subscribe({
      next: (data) => this.empleados.set(data),
      error: (err) => console.error('Error al cargar empleados', err)
    });
  }

  nuevo() {
    this.editandoId = null;
    this.form.reset({ activo: true });
    this.formVisible = true;
  }

  editar(emp: Empleado) {
    this.editandoId = emp.id ?? null;
    this.form.patchValue(emp);
    this.formVisible = true;
  }

  eliminar(emp: Empleado) {
    if (confirm(`¿Eliminar a ${emp.nombre}?`)) {
      this.api.delete(emp.id!).subscribe({
        next: () => this.refrescar(),
        error: (err) => console.error('Error al eliminar', err)
      });
    }
  }

  guardar() {
    const data = this.form.value as Empleado;
    if (this.editandoId) {
      this.api.update(this.editandoId, data).subscribe({
        next: () => { this.refrescar(); this.formVisible = false; },
        error: (err) => console.error('Error al actualizar', err)
      });
    } else {
      this.api.create(data).subscribe({
        next: () => { this.refrescar(); this.formVisible = false; },
        error: (err) => console.error('Error al crear', err)
      });
    }
  }

  cancelar() {
    this.formVisible = false;
    this.editandoId = null;
  }
}
