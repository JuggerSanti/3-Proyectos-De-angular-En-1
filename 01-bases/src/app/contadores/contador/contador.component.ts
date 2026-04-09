import {Component} from "@angular/core"

@Component({
  selector: "app-contador",
  template: `

  <h1> {{titulo}}</h1>
  <h3> La base es: <strong>5</strong> </h3>

  <button (click)="base()"> + 5</button>

  <span> {{numero}} </span>

  <button (click)="base(-5)"> - 5</button>

  `
})

export  class ContadorComponent {
    titulo: string = 'Contador App';
    numero: number = 10;


    //base: number 5;
  base(Tipo:number = 5){
    this.numero += + Tipo;
  }


  acumular(valor: number) {
      this.numero += + valor;
  }
}
