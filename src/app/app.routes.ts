import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { GenerateTurnComponent } from './components/generate-turn/generate-turn.component';
import { ConsultTurnComponent } from './components/consult-turn/consult-turn.component';
import { DisplayComponent } from './components/display/display.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'generar', component: GenerateTurnComponent },
  { path: 'consultar', component: ConsultTurnComponent },
  { path: 'display', component: DisplayComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}