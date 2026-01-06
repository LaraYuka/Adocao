import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ListService } from '../../service/list.service';
import { OnInit } from '@angular/core';


@Component({
  selector: 'app-lista',
  standalone: true,
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.css'],
  imports: [CommonModule, FormsModule],
})


export class ListaComponent implements OnInit{
  newItem: string = '';
  message: string = '';

  constructor(public listService: ListService) {}


  addItem() {
    this.message = this.listService.addItem(this.newItem);
    if (!this.message) {
      this.newItem = '';
    }
  }

  caos: string[] = [];

  ngOnInit() {
    this.caos = this.listService.caos();
  }

  listaVisivel: boolean = false; // Inicia com a lista oculta

  // Função que alterna a visibilidade da lista
  toggleLista() {
    this.listaVisivel = !this.listaVisivel;
  }
}
