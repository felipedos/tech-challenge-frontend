TechBlog — Front-end

Front-end desenvolvido em React para o Tech Challenge — Fase 03.

A aplicação fornece a interface para gerenciamento e leitura de posts, incluindo busca, criação, edição, exclusão e autenticação para acesso às funcionalidades administrativas.

Tecnologias

React

Vite

React Router

Axios

Styled Components

Lucide React

Docker

Nginx

Requisitos do desafio atendidos

O projeto atende aos principais requisitos definidos para o Front-end:

Página principal com lista de posts.

Busca por palavra-chave.

Página de leitura completa do post.

Página de criação de posts.

Página de edição de posts.

Página administrativa.

Exclusão de posts.

Login para professores.

Proteção das páginas de criação, edição e administração.

Layout responsivo.

Integração REST com o back-end.

Utilização de React e componentes funcionais.

Utilização de hooks.

Documentação técnica no README.

Pré-requisitos

Antes de executar o projeto, certifique-se de possuir os seguintes programas instalados:

Node.js

npm

Git

Para executar utilizando Docker:

Docker Desktop

Docker Compose

Verificando as instalações

Node.js:

node --version

npm:

npm --version

Git:

git --version

Docker:

docker --version

Docker Compose:

docker compose version

Clonando o projeto

Clone o repositório:

git clone <URL_DO_REPOSITORIO>

Entre na pasta do projeto:

cd <NOME_DO_PROJETO>

Instalação das dependências

Após clonar o projeto, instale as dependências do Front-end:

npm install

Esse comando instala todas as dependências definidas no package.json.

Configuração da API

O Front-end utiliza uma variável de ambiente para definir o endereço do back-end.

Crie um arquivo:

.env

na raiz do projeto.

A configuração padrão utilizada pelo projeto é:

VITE_API_URL=http://localhost:3000

Portanto, considerando o ambiente local:

Front-end: http://localhost:5173
Back-end:  http://localhost:3000

Arquivo .env.example

Para facilitar a configuração por outros desenvolvedores, recomenda-se manter no repositório um arquivo:

.env.example

com:

VITE_API_URL=http://localhost:3000

O arquivo .env pode então ser criado a partir dele.

Linux/macOS

cp .env.example .env

Windows PowerShell

Copy-Item .env.example .env

Depois, confira o conteúdo do .env:

VITE_API_URL=http://localhost:3000

O arquivo .env não deve conter informações que você não deseja versionar. Caso existam informações sensíveis, adicione o arquivo ao .gitignore.

Executando em ambiente de desenvolvimento

Depois de instalar as dependências e configurar o .env, execute:

npm run dev

O Vite iniciará o servidor de desenvolvimento.

A aplicação ficará disponível em:

http://localhost:5173

Build de produção

Para gerar a versão de produção:

npm run build

Os arquivos gerados pelo Vite serão colocados no diretório de build configurado pelo projeto.

Para verificar se o projeto consegue ser compilado corretamente:

npm run build

Docker

O projeto possui uma configuração Docker utilizando um build multistage com Node.js e Nginx.

Arquitetura

Durante a construção da imagem:

O Node.js instala as dependências.

O projeto React é compilado com npm run build.

Os arquivos gerados pelo Vite são armazenados em dist.

Os arquivos de dist são copiados para o Nginx.

O Nginx disponibiliza a aplicação na porta 80 do container.

A porta 80 do container é mapeada para a porta 5173 da máquina local.

Máquina local                 Container

localhost:5173  ───────────►  Nginx:80
                                   │
                                   ▼
                              React/Vite

Subir o Front-end com Docker

Certifique-se de que o Docker Desktop esteja em execução.

Na raiz do projeto, execute:

docker compose up --build

O parâmetro --build garante que a imagem seja reconstruída antes da execução.

Após a inicialização, acesse:

http://localhost:5173

Executar em segundo plano

Para executar o container em segundo plano:

docker compose up --build -d

Verificar o container

docker compose ps

O container utilizado pelo projeto é:

tech_blog_frontend

Também é possível verificar através de:

docker ps

Parar o Front-end

docker compose down

Reconstruir a aplicação

Sempre que forem realizadas alterações no código que precisam ser incorporadas ao build da imagem, execute:

docker compose up --build

Portas

O Docker utiliza o seguinte mapeamento:

ports:
  - "5173:80"

Isso significa:

5173: porta utilizada na máquina local;

80: porta utilizada pelo Nginx dentro do container.

Portanto, o endereço do Front-end é:

http://localhost:5173

Comunicação com o Back-end

O Front-end utiliza o seguinte endereço para acessar o Back-end:

http://localhost:3000

A arquitetura local é:

┌──────────────────────────────┐
│          Navegador           │
│                              │
│  http://localhost:5173       │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│      Docker Container        │
│                              │
│       Nginx :80              │
│                              │
│       React / Vite           │
└──────────────┬───────────────┘
               │
               │ HTTP
               ▼
┌──────────────────────────────┐
│          Back-end            │
│                              │
│  http://localhost:3000       │
└──────────────────────────────┘

Importante: as requisições da API são realizadas pelo navegador. Por isso, localhost:3000 precisa ser acessível pela máquina onde o navegador está sendo executado.

Build sem Docker

Para gerar a versão de produção diretamente na máquina:

npm install
npm run build

O Vite irá gerar a aplicação no diretório:

dist/

No ambiente Docker, esse diretório é copiado automaticamente para:

/usr/share/nginx/html

dentro da imagem Nginx.

Endpoints utilizados

Considerando o back-end utilizado pelo projeto, os seguintes endpoints são consumidos:

Método

Endpoint

Descrição

GET

/posts

Lista os posts

GET

/posts/:id

Consulta um post específico

GET

/posts/search?termo=Node

Pesquisa posts por palavra-chave

POST

/posts

Cria um novo post

PUT

/posts/:id

Edita um post

DELETE

/posts/:id

Exclui um post

Headers utilizados

Para consultas:

Authorization: aluno123

Para operações de professor:

Authorization: professor123

Nas operações de criação e edição:

Content-Type: application/json

Login

Como os endpoints fornecidos pelo back-end não apresentam um endpoint específico de autenticação/login, o Front-end utiliza o mecanismo de autorização existente no back-end.

A senha de professor configurada para o projeto é:

professor123

Após o login, o Front-end armazena o token no:

localStorage

e utiliza esse token no header:

Authorization

nas requisições que necessitam de autorização.

Esse mecanismo pode ser substituído posteriormente por um endpoint real de autenticação caso o back-end disponibilize essa funcionalidade.

Funcionalidades

Aluno

O usuário sem acesso administrativo pode:

visualizar os posts;

pesquisar posts;

abrir um post;

ler o conteúdo completo.

Fluxo:

Home
  │
  ├── Busca
  │
  └── Leitura do post

Professor

O professor possui acesso às funcionalidades administrativas.

Fluxo:

Login
  │
  ▼
Administração
  │
  ├── Criar post
  │
  ├── Editar post
  │
  ├── Excluir post
  │
  └── Ler post

As páginas administrativas são protegidas pelo mecanismo de autenticação/autorização implementado no Front-end.

Estrutura do projeto

src/
├── api/
│   └── api.js
│
├── components/
│   ├── ErrorMessage.jsx
│   ├── Layout.jsx
│   ├── Loading.jsx
│   ├── PostCard.jsx
│   ├── PostForm.jsx
│   └── ProtectedRoute.jsx
│
├── context/
│   └── AuthContext.jsx
│
├── pages/
│   ├── Admin.jsx
│   ├── CreatePost.jsx
│   ├── EditPost.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   └── Post.jsx
│
├── styles/
│   └── global.css
│
├── App.jsx
└── main.jsx

Fluxo da aplicação

Fluxo do aluno

Home
  │
  ├── Lista de posts
  │
  ├── Busca por palavra-chave
  │
  └── Leitura completa

Fluxo do professor

Login
  │
  ▼
Administração
  │
  ├── Criar
  │
  ├── Editar
  │
  └── Excluir

Formato dos posts

O projeto assume que o back-end retorna os posts seguindo o formato:

{
  "_id": "id-do-post",
  "titulo": "Criar API",
  "conteudo": "Criando uma API utilizando Node.js",
  "autor": "Felipe Souza"
}

Caso o back-end retorne nomes de campos diferentes, o mapeamento deverá ser ajustado nos componentes responsáveis pela apresentação dos posts.

Integração com o Back-end

A comunicação entre Front-end e Back-end é realizada através de requisições HTTP utilizando a API REST.

O endereço base é definido através da variável:

VITE_API_URL

Exemplo:

VITE_API_URL=http://localhost:3000

Isso permite alterar o endereço do back-end sem precisar modificar diretamente o código-fonte da aplicação.

Troubleshooting

npm não é reconhecido

Verifique se o Node.js está instalado:

node --version

Caso o comando não seja reconhecido, instale o Node.js e reinicie o terminal.

Erro ao instalar dependências

Tente:

npm install

Caso exista algum problema relacionado ao cache:

npm cache clean --force

Depois:

npm install

Front-end não consegue acessar o back-end

Verifique se o back-end está em execução.

O endereço esperado é:

http://localhost:3000

Também confira o arquivo:

.env

e confirme:

VITE_API_URL=http://localhost:3000

Erro de CORS

Caso o navegador apresente erro de CORS, verifique a configuração de CORS do back-end.

O Front-end é executado em:

http://localhost:5173

e o Back-end em:

http://localhost:3000

Como são origens diferentes, o Back-end precisa permitir requisições provenientes da origem do Front-end.

Docker não inicia

Verifique se o Docker Desktop está aberto.

Depois execute:

docker --version

e:

docker compose version

Se ambos funcionarem, tente:

docker compose up --build

Porta 5173 já está sendo utilizada

Se a porta 5173 já estiver sendo utilizada por outro processo, será necessário identificar o processo ou alterar o mapeamento de portas definido no Docker.

Não altere somente o endereço exibido no README: o mapeamento deve ser alterado também na configuração do Docker.

Comandos principais

Instalar dependências

npm install

Executar em desenvolvimento

npm run dev

Gerar build

npm run build

Subir com Docker

docker compose up --build

Subir Docker em segundo plano

docker compose up --build -d

Ver containers

docker compose ps

Parar containers

docker compose down

Resumo da instalação

Para executar rapidamente o projeto em ambiente local:

git clone <URL_DO_REPOSITORIO>

cd <NOME_DO_PROJETO>

npm install

Crie o arquivo .env:

VITE_API_URL=http://localhost:3000

Execute o Front-end:

npm run dev

Acesse:

http://localhost:5173

Executando com Docker

Com Docker Desktop iniciado:

docker compose up --build

Depois acesse:

http://localhost:5173

Para parar:

docker compose down