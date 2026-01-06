import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {CachorroService, Cachorro } from '../../service/cachorro.service';

@Component({
  selector: 'app-cachorro',
  standalone: true,
  imports: [NgIf, FormsModule, NgFor],
  templateUrl: './cachorro.component.html',
  styleUrl: './cachorro.component.css'
})
export class CachorroComponent {

  add: boolean = false;
  cachorro: Cachorro ={
    raca: '',
    nome: '',
    genero: '',
    cor: '',
    idade: 0,
    vacinado: '',
  };

  listaDeCachorro: Cachorro [] = [];

  constructor(private cachorroService: CachorroService){
    this.listaDeCachorro = this.cachorroService.retornaCachorro();
  }

  telaAdd(){
    this.add = (this.add) ? false : true;
  }

  addCachorro(){

    if (!this.cachorro.raca || !this.cachorro.cor || !this.cachorro.genero || !this.cachorro.nome || !this.cachorro.vacinado) {
      alert('Todos os campos devem ser preenchidos!');
      return;
    }

    const cachorroExistente = this.listaDeCachorro.some(c => c.raca === this.cachorro.raca && c.cor === this.cachorro.cor && c.genero === this.cachorro.genero && c.idade === this.cachorro.idade && c.nome === this.cachorro.nome && c.vacinado === this.cachorro.vacinado);
    if (cachorroExistente) {
      alert('Já existe um cachorro com essas especificações');
      return;
    }

    const cachorroExistenteNome = this.listaDeCachorro.some(c => c.nome === this.cachorro.nome );
    if (cachorroExistenteNome) {
      alert('Já existe um cachorro com esse nome');
      return;
    }

    this.cachorroService.addCachorro(this.cachorro);

    /*
    if(this.cachorro != null){
      this.cachorroService.addCachorro(this.cachorro);
    }
      */

    this.cachorro = {
      raca: '',
      nome: '',
      genero: '',
      cor: '',
      idade: 0,
      vacinado: ''
    };
    this.telaAdd();
    
    

    }
}
