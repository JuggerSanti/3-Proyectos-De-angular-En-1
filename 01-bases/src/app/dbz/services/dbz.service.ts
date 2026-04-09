import { Injectable } from "@angular/core";
import { Cazadores } from '../interfaces/dbz.interface';


@Injectable()
export class DbzService {


  private _Cazadores: Cazadores [] = [
    {
      Nombre: "Sanemi",
      poder: 500
    },
    {
      Nombre: "Shinjuro",
      poder: 350
    }
  ];

  get Cazadores(): Cazadores[] {
    return [...this._Cazadores];
  }

  constructor() {}

  agregarCaza(Cazador: Cazadores) {
    this._Cazadores.push(Cazador);
  }


}
