import { Routes } from '@angular/router';
import { HomeComponent } from './componentes/home/home.component';
import { ListaComponent } from './componentes/lista/lista.component';
import { NoticiasComponent } from './componentes/noticias/noticias.component';
import { ContatoComponent } from './componentes/contato/contato.component';
import { AdocaoComponent } from './componentes/adocao/adocao.component';
import { CachorroComponent } from './componentes/cachorro/cachorro.component';

export const routes: Routes = [

    {
        path: '',
        component: HomeComponent,
    },
    {
        path: 'lista',
        component: ListaComponent,
    },
    {
        path: 'noticias',
        component: NoticiasComponent,
    },
    {
        path: 'contato',
        component: ContatoComponent,
    },
    {
        path: 'adocao',
        component: AdocaoComponent,
    },
    {
        path: 'cachorro',
        component: CachorroComponent
    }
];
