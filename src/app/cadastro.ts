import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Router,RouterLink} from '@angular/router';
import {AuthService} from './auth.service';
@Component({selector:'app-cadastro',imports:[FormsModule,RouterLink],template:`
<main class="card"><h1>Cadastro</h1>
<form (ngSubmit)="cadastrar()">
<label>Nome <input name="nome" [(ngModel)]="nome" required></label>
<label>Usuario <input name="usuario" [(ngModel)]="usuario" required type="email"></label>
<label>Senha <input name="senha" [(ngModel)]="senha" required type="password" minlength="5"></label>
@if(erro){<p class="erro">{{erro}}</p>}
<button>Cadastrar</button></form>
<p>Ja tem conta? <a routerLink="/entrar">Entrar</a></p></main>`})
export class Cadastro{
  nome='';usuario='';senha='';erro='';
  constructor(private auth:AuthService,private router:Router){}
  cadastrar(){this.auth.cadastrar(this.nome,this.usuario,this.senha).subscribe({
    next:()=>this.router.navigate(['/entrar']),
    error:()=>this.erro='Nao foi possivel cadastrar. Confira os dados.'});}
}
