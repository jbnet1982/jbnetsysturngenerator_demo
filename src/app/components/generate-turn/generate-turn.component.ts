import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Turn } from '../../models/turn.model';
import { TurnService } from '../../services/turn.service';
import { 
  GridModule, 
  CardModule, 
  SpinnerModule, 
  ModalModule,
  ButtonModule,
  FormModule     
} from "@coreui/angular";

import { IconModule, IconSetService } from '@coreui/icons-angular';
import { cilArrowLeft, cilCheckCircle } from '@coreui/icons';

@Component({
  selector: 'app-generate-turn',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    GridModule,
    CardModule,
    SpinnerModule,
    ModalModule,
    ButtonModule,
    FormModule,
    IconModule
  ],
  providers: [IconSetService],
  templateUrl: './generate-turn.component.html',
  styleUrls: ['./generate-turn.component.scss']
})
export class GenerateTurnComponent implements OnInit {
  turnForm: FormGroup;
  services$!: Observable<string[]>;
  isProcessing = false;
  showConfirmationModal = false;
  generatedTurn: Turn | null = null;

  constructor(
    private fb: FormBuilder,
    private turnService: TurnService,
    private router: Router,
    public iconSet: IconSetService
  ) {
    
    this.iconSet.icons = { cilArrowLeft, cilCheckCircle };

    this.turnForm = this.fb.group({
      service: ['', Validators.required],
      customerName: ['', Validators.required],
      customerId: ['', [Validators.required, Validators.pattern('^[0-9]+$')]]
    });
  }

  ngOnInit(): void {
    this.services$ = this.turnService.getServices();
  }

  onSubmit(): void {
    if (this.turnForm.invalid) {
      this.turnForm.markAllAsTouched();
      return;
    }

    this.isProcessing = true;
    this.turnService.generateTurn(this.turnForm.value).subscribe({
      next: (newTurn: Turn) => {
        this.generatedTurn = newTurn;
        this.isProcessing = false;
        this.showConfirmationModal = true;
      },
      error: (err) => {
        console.error('Error al generar el turno:', err);
        this.isProcessing = false;
      }
    });
  }

  closeModalAndReset(): void {
    this.showConfirmationModal = false;
    this.turnForm.reset();
    this.generatedTurn = null;
    this.router.navigate(['/']);
  }
}