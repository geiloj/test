import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {CharacterPreview} from './character-preview/character-preview';

const routes: Routes = [
  // Wichtig: Der Parameter in der URL MUSS exakt so heißen wie dein Input ("name")!
  { path: 'character/:name', component: CharacterPreview },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      // DIESE ZEILE AKTIVIEREN:
      bindToComponentInputs: true
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
