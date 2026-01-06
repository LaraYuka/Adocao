import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ListService {
  private list: string[] = [];

  caos() {
    return ['Pastor-alemão', 'Husky siberiano', 'Beagle', 'Border collie', 'lulu da pomeranian']; 
  }

  constructor() {}


  getList(): string[] {
    return this.list;
  }


  addItem(item: string): string {
    if (!item.trim()) {
      return 'O item não pode ser vazio!';
    }

    if (this.list.includes(item)) {
      return 'O item já existe na lista!';
    }

    this.list.push(item);
    return '';
  }
}