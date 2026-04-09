import { Component } from '@angular/core';

import { Cazadores } from '../interfaces/dbz.interface';

import { DbzService } from '../services/dbz.service';
import { DbzModule } from '../dbz.module';



@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.css']
})
export class MainPageComponent {


nuevo:Cazadores = {
  Nombre: "Akaza",
  poder: 122
}


constructor (){}

}
