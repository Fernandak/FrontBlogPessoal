# Front Blog Pessoal

## Como startar

Pre-requisitos: Node 24 e o back rodando em http://localhost:8080
(https://github.com/Fernandak/BlogPessoal).

```bash
git clone https://github.com/Fernandak/FrontBlogPessoal.git
cd FrontBlogPessoal
npm install
npm start
```

Abra http://localhost:4200.


Front do Blog Pessoal em Angular 22, componentes standalone e signals,
consumindo a API do repositorio BlogPessoal.

## Como rodar

Suba o back em http://localhost:8080 e depois:

```bash
npm install
npm start
```

Abra http://localhost:4200. A URL da API fica em
`src/environments/environment.ts`.

## Telas

- `/entrar` e `/cadastro`
- `/home`: lista de postagens, nova postagem e novo tema

## Build

```bash
npm run build
```

