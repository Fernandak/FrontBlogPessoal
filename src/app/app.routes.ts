import {Routes} from '@angular/router';
import {Entrar} from './entrar';
import {Cadastro} from './cadastro';
import {Home} from './home';
export const routes:Routes=[
 {path:'',redirectTo:'entrar',pathMatch:'full'},
 {path:'entrar',component:Entrar},
 {path:'cadastro',component:Cadastro},
 {path:'home',component:Home},
];
