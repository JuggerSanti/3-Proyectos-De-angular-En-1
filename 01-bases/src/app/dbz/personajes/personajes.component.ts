import { Component } from '@angular/core';
import { DbzService } from '../services/dbz.service';

@Component({
  selector: 'app-personajes',
  templateUrl: './personajes.component.html',

})
export class PersonajesComponent {

 get Cazadores () {
  return this.DbzService.Cazadores;
 }

 constructor (private DbzService: DbzService) {

 }
}
