import { Component } from '@angular/core';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.component.html',

})
export class ListadoComponent {

  heroes: string[] = ["pyke", "Morde", "Yasuo", "lilia", "kaisa"];
  heroeBorrado: string = "";

  borrarHeroe() {
   this.heroeBorrado = this.heroes.shift() || "", true;
  }



}
