import {Injectable} from '@angular/core';
import {HttpClient,HttpHeaders} from '@angular/common/http';
import {environment} from '../environments/environment';
import {AuthService} from './auth.service';
import {Postagem,Tema} from './models';
@Injectable({providedIn:'root'})
export class BlogService{
  constructor(private http:HttpClient,private auth:AuthService){}
  private headers(){return{headers:new HttpHeaders({Authorization:this.auth.token})};}
  postagens(){return this.http.get<Postagem[]>(`${environment.apiUrl}/postagens`,this.headers());}
  temas(){return this.http.get<Tema[]>(`${environment.apiUrl}/temas`,this.headers());}
  criarTema(descricao:string){return this.http.post<Tema>(`${environment.apiUrl}/temas`,{descricao},this.headers());}
  criarPostagem(titulo:string,texto:string,temaId:number){
    return this.http.post<Postagem>(`${environment.apiUrl}/postagens`,
      {titulo,texto,tema:{id:temaId},usuario:{id:this.auth.usuario()?.id}},this.headers());
  }
}
