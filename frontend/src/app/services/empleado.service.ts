import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Empleado } from './empleado.model';

@Injectable({ providedIn: 'root' })
export class EmpleadoService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBase}/empleados/`;

  // Listar empleados (soporta paginación de DRF)
  list(): Observable<Empleado[]> {
    return this.http.get<any>(this.baseUrl).pipe(
      map(res => Array.isArray(res) ? res : res.results)
    );
  }

  // Crear un empleado
  create(emp: Empleado): Observable<Empleado> {
    return this.http.post<Empleado>(this.baseUrl, emp);
  }

  // Actualizar un empleado
  update(id: number, emp: Empleado): Observable<Empleado> {
    return this.http.put<Empleado>(`${this.baseUrl}${id}/`, emp);
  }

  // Eliminar un empleado
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${id}/`);
  }
}
