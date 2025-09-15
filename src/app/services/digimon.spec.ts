import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Digimon {
  name: string;
  img: string;
  level: string;
}

@Injectable({
  providedIn: 'root'
})
export class DigimonService {

  private apiUrl = 'https://digimon-api.vercel.app/api/digimon';

  constructor(private http: HttpClient) { }

  getDigimons(): Observable<Digimon[]> {
    return this.http.get<Digimon[]>(this.apiUrl);
  }
}
