import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Cazadores } from '../interfaces/dbz.interface';
import { DbzService } from '../services/dbz.service';

@Component({
  selector: 'app-agregar',
  templateUrl: './agregar.component.html',

})
export class AgregarComponent {

 @Input() nuevo: Cazadores = {
    Nombre: "",
    poder: 0
  }

  constructor (private DbzService: DbzService) {}

  //@Output () onNuevoCazador: EventEmitter<Cazadores> = new EventEmitter();

   agregar(){
    if (this.nuevo.Nombre.trim().length === 0 ) { return; };

    console.log(this.nuevo);
    //this.onNuevoCazador.emit(this.nuevo)
    this.DbzService.agregarCaza(this.nuevo);

    this.nuevo = {
      Nombre: "",
      poder: 0
    }
   }

}
