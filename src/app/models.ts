export interface UsuarioLogin{id:number;nome:string;usuario:string;senha:string;foto?:string;token:string}
export interface Tema{id:number;descricao:string}
export interface Postagem{id:number;titulo:string;texto:string;data?:string;tema?:Tema;usuario?:{id:number;nome:string}}
