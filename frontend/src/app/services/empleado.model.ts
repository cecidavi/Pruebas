export interface Empleado {
  id?: number;
  nombre: string;
  apellido: string;
  email: string;
  puesto?: string;
  activo?: boolean;
  fecha_ingreso?: string;
}
