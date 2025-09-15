// src/app/services/digimon.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, map } from 'rxjs';

export interface Digimon {
  id: number;
  name: string;
  images: { href: string; transparent: boolean }[];
  types: { id: number; type: string }[];
  attributes: { id: number; attribute: string }[];
  levels: { id: number; level: string }[];
  fields: { id: number; field: string; image: string }[];
  releaseDate: string;
  descriptions: { origin: string; language: string; description: string }[];
  skills: { id: number; skill: string; translation: string; description: string }[];
  priorEvolutions: { id: number; digimon: string }[];
  nextEvolutions: { id: number; digimon: string }[];
}

export interface DigimonResponse {
  id: number;
  name: string;
  images: { href: string; transparent: boolean }[];
  types: { id: number; type: string }[];
  attributes: { id: number; attribute: string }[];
  levels: { id: number; level: string }[];
  fields: { id: number; field: string; image: string }[];
  releaseDate: string;
  descriptions: { origin: string; language: string; description: string }[];
  skills: { id: number; skill: string; translation: string; description: string }[];
  priorEvolutions: { id: number; digimon: string }[];
  nextEvolutions: { id: number; digimon: string }[];
}

export interface DigimonListResponse {
  content: DigimonResponse[];
  pageable: any;
  totalElements: number;
  totalPages: number;
  last: boolean;
  size: number;
  number: number;
  sort: any;
  first: boolean;
  numberOfElements: number;
  empty: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DigimonService {
  private apiUrl = 'https://digi-api.com/api/v1/digimon';

  constructor(private http: HttpClient) { }

  getByName(name: string): Observable<Digimon[]> {
    console.log('Buscando por nome:', name);
    return this.http.get<DigimonListResponse>(`${this.apiUrl}?name=${name}`).pipe(
      map(response => this.mapDigimonList(response)),
      catchError(error => {
        console.error('Erro na busca por nome:', error);
        return of([]);
      })
    );
  }

  getById(id: number): Observable<Digimon | null> {
    console.log('Buscando por ID:', id);
    return this.http.get<DigimonResponse>(`${this.apiUrl}/${id}`).pipe(
      map(response => this.mapSingleDigimon(response)),
      catchError(error => {
        console.error('Erro na busca por ID:', error);
        return of(null);
      })
    );
  }

  private mapDigimonList(response: DigimonListResponse): Digimon[] {
    return response.content.map(digimon => this.mapSingleDigimon(digimon));
  }

  private mapSingleDigimon(digimon: DigimonResponse): Digimon {
    return {
      id: digimon.id,
      name: digimon.name,
      images: digimon.images,
      types: digimon.types,
      attributes: digimon.attributes,
      levels: digimon.levels,
      fields: digimon.fields,
      releaseDate: digimon.releaseDate,
      descriptions: digimon.descriptions,
      skills: digimon.skills,
      priorEvolutions: digimon.priorEvolutions,
      nextEvolutions: digimon.nextEvolutions
    };
  }

  // Método para testar a API
  testApi() {
    console.log('Testando API...');
    
    // Teste por ID
    this.getById(1).subscribe(data => {
      console.log('Resultado por ID (1):', data);
    });

    // Teste por nome
    this.getByName('Agumon').subscribe(data => {
      console.log('Resultado por nome (Agumon):', data);
    });
  }
}