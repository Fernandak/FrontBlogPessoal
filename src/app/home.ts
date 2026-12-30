import {Component,OnInit,signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {AuthService} from './auth.service';
import {BlogService} from './blog.service';
import {Postagem,Tema} from './models';
@Component({selector:'app-home',imports:[FormsModule],template:`
<main>
<header><h1>Blog Pessoal</h1><span>{{auth.usuario()?.nome}}</span>
<button (click)="sair()">Sair</button></header>
<section class="card"><h2>Nova postagem</h2>
<form (ngSubmit)="publicar()">
<label>Titulo <input name="titulo" [(ngModel)]="titulo" required></label>
<label>Texto <textarea name="texto" [(ngModel)]="texto" required></textarea></label>
<label>Tema <select name="tema" [(ngModel)]="temaId">
@if(temas().length===0){<option [value]="0">Nenhum tema ainda - crie um abaixo</option>}
@for(tema of temas();track tema.id){<option [value]="tema.id">{{tema.descricao}}</option>}
</select></label>
<button [disabled]="temaId==0">Publicar</button></form>
<form (ngSubmit)="criarTema()">
<label>Novo tema <input name="novoTema" [(ngModel)]="novoTema"></label>
<button>Criar tema</button></form></section>
@if(erro()){<p class="erro">{{erro()}}</p>}
@for(post of postagens();track post.id){
<article class="card"><h2>{{post.titulo}}</h2><p>{{post.texto}}</p>
<small>{{post.tema?.descricao}} - {{post.usuario?.nome}}</small></article>
}@empty{<p>Nenhuma postagem ainda.</p>}
</main>`})
export class Home implements OnInit{
  postagens=signal<Postagem[]>([]);temas=signal<Tema[]>([]);erro=signal('');
  titulo='';texto='';temaId=0;novoTema='';
  constructor(public auth:AuthService,private blog:BlogService,private router:Router){}
  ngOnInit(){this.carregar();}
  carregar(){
    this.blog.postagens().subscribe({next:p=>this.postagens.set(p),
      error:()=>this.erro.set('Nao foi possivel carregar as postagens.')});
    this.blog.temas().subscribe({next:t=>{this.temas.set(t);this.temaId=t[0]?.id??0;},error:()=>this.erro.set('Nao foi possivel carregar os temas.')});
  }
  publicar(){if(this.titulo.trim().length<5){this.erro.set('O titulo precisa de pelo menos 5 letras.');return;}
    if(this.texto.trim().length<10){this.erro.set('O texto precisa de pelo menos 10 letras.');return;}
    this.blog.criarPostagem(this.titulo,this.texto,Number(this.temaId))
    .subscribe({next:()=>{this.titulo='';this.texto='';this.carregar();},
      error:()=>this.erro.set('Nao foi possivel publicar.')});}
  criarTema(){if(this.novoTema.trim().length<4){this.erro.set('O tema precisa de pelo menos 4 letras.');return;}
    this.blog.criarTema(this.novoTema.trim()).subscribe({next:()=>{this.novoTema='';this.erro.set('');this.carregar();},
      error:()=>this.erro.set('Nao foi possivel criar o tema.')});}
  sair(){this.auth.sair();this.router.navigate(['/entrar']);}
}
