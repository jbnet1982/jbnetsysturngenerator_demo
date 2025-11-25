
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Observable } from 'rxjs';
import { Turn } from '../../models/turn.model';
import { TurnService } from '../../services/turn.service';
import { RowComponent, ColComponent, TableModule } from '@coreui/angular';

@Component({
  selector: 'app-display',
  standalone: true,
  imports: [
    CommonModule,
    RowComponent,
    ColComponent,
    TableModule
  ],
  templateUrl: './display.component.html',
  styleUrls: ['./display.component.scss'],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ]
})
export class DisplayComponent {
  attendingTurns$: Observable<Turn[]>;
  upcomingTurns$: Observable<Turn[]>;

  constructor(private turnService: TurnService) {
    this.attendingTurns$ = this.turnService.attendingTurns$;
    this.upcomingTurns$ = this.turnService.upcomingTurns$;
  }
}