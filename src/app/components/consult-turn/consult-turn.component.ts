import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Turn } from '../../models/turn.model';
import { TurnService } from '../../services/turn.service';

import {
  GridModule,
  CardModule,
  FormModule,
  ButtonModule,
  SpinnerModule,
  AlertModule,
  BadgeModule
} from '@coreui/angular';

// Imports de Iconos
import { IconModule, IconSetService } from '@coreui/icons-angular';
import { cilArrowLeft, cilSearch, cilX, cilCheckCircle, cilWarning, cilUser } from '@coreui/icons';

@Component({
  selector: 'app-consult-turn',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    GridModule,
    CardModule,
    FormModule,
    ButtonModule,
    SpinnerModule,
    AlertModule,
    BadgeModule,
    IconModule
  ],
  providers: [IconSetService],
  templateUrl: './consult-turn.component.html',
  styleUrls: ['./consult-turn.component.scss']
})
export class ConsultTurnComponent {
  searchTerm: string = '';
  foundTurn: Turn | null = null;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  isLoading = false;

  constructor(
    private turnService: TurnService,
    public iconSet: IconSetService
  ) {
    this.iconSet.icons = { cilArrowLeft, cilSearch, cilX, cilCheckCircle, cilWarning, cilUser };
  }

  searchTurn() {
    if (!this.searchTerm.trim()) return;

    this.isLoading = true;
    this.foundTurn = null;
    this.errorMessage = null;
    this.successMessage = null;

    this.turnService.consultTurn(this.searchTerm).subscribe({
      next: (turn) => {
        this.foundTurn = turn;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = "No se encontró ningún turno con esos datos.";
        this.isLoading = false;
      }
    });
  }

  cancelTurn() {
    if (this.foundTurn && this.foundTurn.status === 'pending') {
      if(!confirm('¿Está seguro de cancelar su turno?')) return;

      this.turnService.cancelTurn(this.foundTurn.id).subscribe({
        next: (updatedTurn) => {
          this.foundTurn = updatedTurn;
          this.successMessage = 'El turno ha sido cancelado exitosamente.';
        },
        error: (err) => {
          this.errorMessage = err.message || 'Error al cancelar.';
        }
      });
    }
  }

  getStatusColor(status: string): string {
    switch(status) {
      case 'pending': return 'warning';
      case 'attending': return 'info';
      case 'attended': return 'success';
      case 'canceled': return 'danger';
      default: return 'secondary';
    }
  }
}