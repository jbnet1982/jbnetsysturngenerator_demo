import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError, timer } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';
import { Turn } from '../models/turn.model';

@Injectable({
  providedIn: 'root'
})
export class TurnService {
  // Lista simulada de turnos en nuestra "base de datos"
  private turns: Turn[] = [];

  // BehaviorSubject para emitir la lista completa de turnos
  private turns$ = new BehaviorSubject<Turn[]>([]);

  // Observables específicos para la pantalla de visualización
  public attendingTurns$: Observable<Turn[]>;
  public upcomingTurns$: Observable<Turn[]>;

  private serviceCounters = new Map<string, number>();

  constructor() {
    this.serviceCounters.set('Caja', 100);
    this.serviceCounters.set('Atención al Cliente', 200);
    this.serviceCounters.set('Consulta General', 300);

    // Inicializamos los observables para la pantalla
    this.attendingTurns$ = this.turns$.pipe(
      map(turns => turns.filter(t => t.status === 'attending').sort((a, b) => a.numericId - b.numericId).slice(-5)) // Muestra los últimos 5 atendidos
    );

    this.upcomingTurns$ = this.turns$.pipe(
      map(turns => turns.filter(t => t.status === 'pending').sort((a, b) => a.numericId - b.numericId).slice(0, 5)) // Muestra los próximos 5 pendientes
    );

    // Simular el llamado de turnos para la pantalla de visualización
    this.simulateTurnCalls();
  }

  getServices(): Observable<string[]> {
    return of(['Caja', 'Atención al Cliente', 'Consulta General', 'Pediatría']);
  }

  // Genera un nuevo turno
  generateTurn(turnData: { service: string; customerName: string; customerId: string }): Observable<Turn> {
    const prefix = turnData.service.substring(0, 1).toUpperCase();
    let currentNumber = this.serviceCounters.get(turnData.service) || 500;
    currentNumber++;
    this.serviceCounters.set(turnData.service, currentNumber);

    const newTurn: Turn = {
      id: `${prefix}-${currentNumber}`,
      numericId: currentNumber,
      prefix: prefix,
      service: turnData.service,
      customerName: turnData.customerName,
      customerId: turnData.customerId,
      status: 'pending',
      createdAt: new Date(),
    };

    this.turns.push(newTurn);
    this.turns$.next([...this.turns]);
    console.log('Turno Generado:', newTurn);
    return of(newTurn);
  }

  // Consulta un turno por ID o documento
  consultTurn(searchTerm: string): Observable<Turn> {
    const foundTurn = this.turns.find(t => t.id.toLowerCase() === searchTerm.toLowerCase() || t.customerId === searchTerm);
    return foundTurn ? of(foundTurn) : throwError(() => new Error('Turno no encontrado'));
  }

  // Cancela un turno
  cancelTurn(turnId: string): Observable<Turn> {
    const turnIndex = this.turns.findIndex(t => t.id === turnId);
    if (turnIndex > -1 && this.turns[turnIndex].status === 'pending') {
      this.turns[turnIndex].status = 'cancelled';
      this.turns$.next([...this.turns]);
      return of(this.turns[turnIndex]);
    }
    return throwError(() => new Error('No se pudo cancelar el turno'));
  }
  
  // Simulación para la pantalla grande
  private simulateTurnCalls() {
    timer(5000, 8000).subscribe(() => { // Llama un turno cada 8 segundos
      const pendingTurns = this.turns.filter(t => t.status === 'pending').sort((a, b) => a.numericId - b.numericId);

      if (pendingTurns.length > 0) {
        const turnToCall = pendingTurns[0];
        const turnIndex = this.turns.findIndex(t => t.id === turnToCall.id);
        
        if (turnIndex !== -1) {
          this.turns[turnIndex].status = 'attending';
          this.turns[turnIndex].assignedDesk = Math.floor(Math.random() * 10) + 1; // Asigna un módulo aleatorio
          
          // Opcional: Marcar como "atendido" después de un tiempo
          setTimeout(() => {
              const attendedIndex = this.turns.findIndex(t => t.id === turnToCall.id);
              if (attendedIndex !== -1 && this.turns[attendedIndex].status === 'attending') {
                this.turns[attendedIndex].status = 'attended';
                this.turns$.next([...this.turns]);
              }
          }, 30000); // Se marca como atendido después de 30s
          
          this.turns$.next([...this.turns]);
        }
      }
    });
  }
}