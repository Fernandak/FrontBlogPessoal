import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Router,RouterLink} from '@angular/router';
import {AuthService} from './auth.service';
@Component({selector:'app-entrar',imports:[FormsModule,RouterLink],template:`
<main class="card"><h1>Entrar</h1>
<form (ngSubmit)="entrar()">
<label>Usuario <input name="usuario" [(ngModel)]="usuario" required type="email"></label>
<label>Senha <input name="senha" [(ngModel)]="senha" required type="password"></label>
@if(erro){<p class="erro">{{erro}}</p>}
<button>Entrar</button></form>
<p>Nao tem conta? <a routerLink="/cadastro">Cadastre-se</a></p></main>`})
export class Entrar{
  usuario='';senha='';erro='';
  constructor(private auth:AuthService,private router:Router){}
  entrar(){this.auth.entrar(this.usuario,this.senha).subscribe({
    next:()=>this.router.navigate(['/home']),
    error:()=>this.erro='Usuario ou senha invalidos.'});}
}
