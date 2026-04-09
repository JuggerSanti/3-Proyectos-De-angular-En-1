import { Component } from '@angular/core';
import { PaisService } from '../../services/pais.service';

@Component({
  selector: 'app-por-pais',
  templateUrl: './por-pais.component.html',

})
export class PorPaisComponent {

  termino: string = '';
  hayError: boolean= false

  constructor(private paisService: PaisService) {}

  buscar() {
    this.hayError = false
    console.log(this.termino);

    this.paisService.buscarpais(this.termino)
    .subscribe((resp) => {
      this.hayError = false
      console.log(resp)
    }, (err) => {
      this.hayError = true
    });


    // .subscribe({
    //   next(res) {
    //     this.hayError = false
    //   },
    //   error(err) {
    //     this.hayError = true
    //   },
    //   complete() {

    //   },
    // });

  }

}
