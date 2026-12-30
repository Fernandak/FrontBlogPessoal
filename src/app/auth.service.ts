import {Injectable,signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {tap} from 'rxjs';
import {environment} from '../environments/environment';
import {UsuarioLogin} from './models';
@Injectable({providedIn:'root'})
export class AuthService{
  readonly usuario=signal<UsuarioLogin|null>(JSON.parse(localStorage.getItem('usuario')??'null'));
  constructor(private http:HttpClient){}
  entrar(usuario:string,senha:string){
    return this.http.post<UsuarioLogin>(`${environment.apiUrl}/usuarios/logar`,{usuario,senha})
      .pipe(tap(u=>{localStorage.setItem('usuario',JSON.stringify(u));this.usuario.set(u);}));
  }
  cadastrar(nome:string,usuario:string,senha:string){
    return this.http.post(`${environment.apiUrl}/usuarios/cadastrar`,{nome,usuario,senha});
  }
  sair(){localStorage.removeItem('usuario');this.usuario.set(null);}
  get token(){return this.usuario()?.token??'';}
}
