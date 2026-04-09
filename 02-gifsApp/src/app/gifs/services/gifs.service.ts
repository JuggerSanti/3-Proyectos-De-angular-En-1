import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { SearchGifsResponse , Gif} from '../interface/gifs.interface';


@Injectable({
  providedIn: 'root'
})
export class GifsService {

  private ApiKey: string = "YItifo7gHl3l095FGOJsEfEYbkwBLglv";
  private servicioUrl: string = "https://api.giphy.com/v1/gifs";
  private _Historial: string[] = [];


  // TODO: cambiar any por su tipo correspondiente
  public resultados: Gif[] = [];

  get Historial() {
    return [...this._Historial];
  }

  constructor(private http: HttpClient) {

    if (localStorage.getItem("historial") ) {
        this._Historial = JSON.parse (localStorage.getItem("historial")!) || [];
        this.resultados = JSON.parse (localStorage.getItem("resultados")!) || [];
    }
  }

  buscarGifs(query: string = "") {

    query = query.trim().toLocaleLowerCase();


    if(!this._Historial.includes(query)){
      this._Historial.unshift(query)
      this._Historial = this._Historial.splice(0,10);

      localStorage.setItem("historial", JSON.stringify(this._Historial));
    }

    const params = new HttpParams()
    .set("api_key", this.ApiKey)
    .set("limit", "10")
    .set("q", query);

    console.log(params.toString())

    this.http.get<SearchGifsResponse>(`${this.servicioUrl}/search`, {params})
    .subscribe((Resp) => {
      this.resultados = Resp.data;
      localStorage.setItem("resultados", JSON.stringify(this.resultados));
    });

  }


}
