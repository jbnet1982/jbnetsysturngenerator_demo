import { bootstrapApplication, BrowserModule } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { App } from './app/app';
import { routes } from './app/app.routes'; 
import { IconModule } from '@coreui/icons-angular';

import { 
  TableModule,
  GridModule,
  CardModule,
  ButtonModule,
  FormModule,
  ModalModule,
  SpinnerModule,
  AlertModule,
  BadgeModule 
} from '@coreui/angular';

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(
      BrowserModule,
      BrowserAnimationsModule,
      ReactiveFormsModule,
      FormsModule,
      TableModule,
      GridModule,
      CardModule,
      ButtonModule,
      IconModule,
      FormModule,
      ModalModule,
      SpinnerModule,
      AlertModule,
      BadgeModule
    )
  ]
}).catch(err => console.error(err));