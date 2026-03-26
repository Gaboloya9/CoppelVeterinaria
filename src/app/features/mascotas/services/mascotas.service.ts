import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Mascota } from '../models/mascota.model';

@Injectable({
  providedIn: 'root'
})

export class MascotasService {

  private baseUrl = "http://localhost:8080/Mascotas"/* `${environment.apiUrl}/mascotas` */;

  constructor(private http: HttpClient) {}

  listar(filtros?: { nombre?: string; enfermedad?: string; fecha?: string }): Observable<Mascota[]> {
    let params = new HttpParams();

    if (filtros?.nombre)      params = params.set('nombreMascota', filtros.nombre);
    if (filtros?.enfermedad)  params = params.set('enfermedad', filtros.enfermedad);
    if (filtros?.fecha)       params = params.set('fechaIngreso', filtros.fecha);
    let list = this.http.get<Mascota[]>(this.baseUrl, { params })
    return list;
  }

  getById(id: number): Observable<Mascota> {
    return this.http.get<Mascota>(`${this.baseUrl}/${id}`);
  }

  crear(mascota: Mascota): Observable<Mascota> {
    return this.http.post<Mascota>(this.baseUrl, mascota);
  }

  actualizar(id: number, mascota: Mascota): Observable<Mascota> {
    return this.http.put<Mascota>(`${this.baseUrl}/${id}`, mascota);
  }

  borrar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
