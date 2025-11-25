export interface Turn {
  id: string; // Ej. 'C-101'
  numericId: number; // Ej. 101
  prefix: string; // Ej. 'C'
  service: string; // Ej. 'Caja'
  customerName: string;
  customerId: string;
  status: 'pending' | 'attending' | 'attended' | 'cancelled';
  createdAt: Date;
  assignedDesk?: number; // Módulo o consultorio asignado
}