import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app.routes'; 

import {
  ButtonModule,
  CardModule,
  FormModule,
  GridModule,
  ModalModule,
  SpinnerModule,
  AlertModule,
  BadgeModule,
  TableModule
} from '@coreui/angular';
import { IconModule } from '@coreui/icons-angular';

import { HomeComponent } from './components/home/home.component';
import { GenerateTurnComponent } from './components/generate-turn/generate-turn.component';
import { ConsultTurnComponent } from './components/consult-turn/consult-turn.component';
import { DisplayComponent } from './components/display/display.component';

@NgModule({

  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HomeComponent,
    GenerateTurnComponent,
    ConsultTurnComponent,
    DisplayComponent,
    GridModule,
    CardModule,
    ButtonModule,
    IconModule,
    FormModule,
    ModalModule,
    SpinnerModule,
    AlertModule,
    BadgeModule,
    TableModule,
  ],
  providers: [],
})
export class AppModule {}