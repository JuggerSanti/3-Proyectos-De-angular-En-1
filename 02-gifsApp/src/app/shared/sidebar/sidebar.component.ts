import { Component } from '@angular/core';
import { GifsService,  } from '../../gifs/services/gifs.service';


@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {


 get historial() {
  return this.GifsService.Historial
 }

 constructor(private GifsService: GifsService) {}

 buscar(Termino: string) {
  this.GifsService.buscarGifs(Termino);
 }

}
