import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CachorroService {

  listaCachorro: Cachorro[] = [];

  constructor() { }

  retornaCachorro() {
    return this.listaCachorro;
  }

  addCachorro(cachorro: Cachorro){
    this.listaCachorro.push(cachorro);
  }

}

export interface Cachorro{
  raca: string;
  nome: string;
  genero: string;
  cor: string;
  idade: number;
  vacinado: string;
}
