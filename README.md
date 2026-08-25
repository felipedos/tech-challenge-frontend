# 🚀 Tech Challenge - Plataforma Dinâmica de Blogging (Front-end)

### 🎓 FIAP - Full Stack Development
**Pós-Tech** | **Turma:** 9FSDT | **Grupo:** 68

---

## 👥 Integrantes do Grupo 68

*   **Rodrigo Nose de Camargo**  
    📧 [rodrigocamargo.dev@gmail.com](mailto:rodrigocamargo.dev@gmail.com)  
    🔗 [GitHub Profile](https://github.com/rodrigocamargodev)

*   **Felipe de Oliveira de Souza**  
    🔗 [GitHub Profile](https://github.com/felipedos)

---

## 📝 Descrição do Projeto

Após a evolução e a refatoração da camada de persistência e serviços no Back-end com Node.js, esta aplicação representa a entrega da **interface gráfica robusta, intuitiva e eficiente** desenvolvida em React para o **Tech Challenge — Fase 03**. 

O principal objetivo do projeto é o fornecimento de uma interface de usuário de alta performance, responsiva e acessível, que serve como canal de transmissão de conteúdos de docentes para alunos da rede pública de ensino a nível nacional. A aplicação realiza o consumo e a orquestração assíncrona de uma API REST, blindando páginas administrativas por meio de mecanismos de autenticação e gerenciamento de estado global.

---

## 🏗️ Arquitetura e Estrutura do Sistema

A aplicação adota as melhores práticas de mercado através do ecossistema React, utilizando componentes funcionais, hooks nativos e o desacoplamento de responsabilidades em diretórios bem definidos:

```text
src/
├── api/
│   └── api.js               # Instância centralizada do Axios e interceptors de requisição
├── components/
│   ├── ErrorMessage.jsx     # Feedback visual para tratamento de falhas e exceções de rede
│   ├── Layout.jsx           # Estrutura visual unificada (Moldura padrão com Header/Footer)
│   ├── Loading.jsx          # Componente reativo para feedback de carregamento assíncrono
│   ├── PostCard.jsx         # Card para exibição resumida (Título, Autor, Descrição) de posts
│   ├── PostForm.jsx         # Formulário unificado e reaproveitável (Criação/Edição)
│   └── ProtectedRoute.jsx   # Guarda de rotas para Website admin
├── context/
│   └── AuthContext.jsx      # Provedor de estado global (Context API) para persistência de sessão
├── pages/
│   ├── Admin.jsx            # Painel geral de governança e gestão (Listar, Editar, Excluir)
│   ├── CreatePost.jsx       # Interface com formulário para criação de novos artigos
│   ├── EditPost.jsx         # Interface de edição com carregamento reativo de dados antigos
│   ├── Home.jsx             # Feed público principal com listagem de posts e barra de pesquisa
│   ├── Login.jsx            # Portal de autenticação administrativa para docentes
│   └── Post.jsx             # Tela de visualização imersiva do conteúdo completo de um post
├── styles/
│   └── global.css           # Estilos globais, resets e tokens visuais da aplicação
├── App.jsx                  # Declaração, amarração das rotas dinâmicas e provedores globais
└── main.jsx                 # Ponto de entrada definitivo da aplicação no React/Vite
```

---

## 🛠️ Tecnologias Utilizadas

*   **Biblioteca Base:** React (Componentes Funcionais e Hooks).
*   **Ferramenta de Build:** Vite (Otimização de bundling e Hot Module Replacement).
*   **Roteamento Dinâmico:** React Router.
*   **Estilização e Responsividade:** CSS Global / Styled Components.
*   **Comunicação HTTP:** Axios (Integração assíncrona com a API REST).
*   **Suíte de Ícones:** Lucide React (Elementos visuais minimalistas).
*   **Ambiente Isolado:** Docker e Docker Compose (Orquestração de microsserviços).
*   **Servidor de Produção:** Nginx (Servidor web embutido no container Docker).
*   **Automação:** GitHub Workflows (Estrutura de CI definida em `ci.yml`).

---

## 📋 Requisitos do Desafio Atendidos

Em conformidade com o briefing da Fase 03, a interface cumpre integralmente os requisitos funcionais e técnicos estipulados:

*   [x] **Página Principal (Lista de posts):** Exibição fluida de posts contendo título, autor e breve descrição, com barra de busca reativa por palavra-chave.
*   [x] **Página de Leitura de Post:** Exibição detalhada do conteúdo completo do post selecionado através do ID.
*   [x] **Página de Criação de Postagens:** Formulário administrativo completo com campos de título, conteúdo e autor.
*   [x] **Página de Edição de Postagens:** Formulário reativo que carrega os dados antigos do post para modificações seguras.
*   [x] **Página Administrativa:** Painel unificado de gestão com listagem total e botões explícitos para acionar a edição e a exclusão.
*   [x] **Autenticação e Autorização:** Bloqueio preventivo e guarda de rotas nas páginas de criação, edição e administração de postagens, liberadas apenas mediante login válido de professores.
*   [x] **Estilização e Responsividade:** Interface adaptável projetada para rodar com excelência tanto em dispositivos móveis quanto em desktops.
*   [x] **Integração com Back-End:** Acoplamento completo com os métodos REST utilizando variáveis de ambiente.
*   [x] **Documentação Técnica:** README estruturado contendo setup inicial, arquitetura da aplicação e guia de uso.

---

## ⚙️ Configuração do Ambiente (Variáveis de Ambiente)

O Front-end utiliza variáveis de ambiente para mapear e consumir dinamicamente as rotas do back-end. Crie um arquivo chamado `.env` na raiz do projeto. O repositório já inclui o arquivo de exemplo `.env.example` para replicação ágil:

**Linux / macOS:**
```bash
cp .env.example .env
```

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

Abra o arquivo `.env` gerado e certifique-se de que a URL aponta para a porta de execução da sua API local:
```env
VITE_API_URL=http://localhost:3000
```

### 🗺️ Mapeamento de Portas e Ambiente Local

| Ambiente | URL Padrão | Responsabilidade |
| :--- | :--- | :--- |
| **Front-end** | `http://localhost:5173` | Interface Gráfica do Usuário (React/Vite) |
| **Back-end** | `http://localhost:3000` | API REST e Persistência de Dados (MongoDB) |

> ⚠️ **Atenção:** O arquivo `.env` está configurado no `.gitignore` do projeto para mitigar o vazamento de configurações ou credenciais locais de máquina no versionamento do GitHub.

---

## 🚦 Guia de Execução

### Pré-requisitos
Antes de executar o projeto, certifique-se de possuir instalado em sua máquina:
*   **Modo Nativo:** Node.js (v20+), npm e Git.
*   **Modo Isolado:** Docker Desktop e Docker Compose ativos em segundo plano.

Para validar se as suas ferramentas locais cumprem os requisitos mínimos de versão, execute no terminal:
```bash
node --version
npm --version
git --version
docker --version
docker compose version
```

### 🎛️ Clonando o Repositório
```bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DO_PROJETO>
```

### 🔌 Opção 1: Inicialização via Docker Compose (Recomendado)
A aplicação possui uma configuração Docker utilizando **Build Multistage** com Node.js e Nginx. Durante o processo de build, o Node instala as dependências e compila os arquivos do React, gerando uma pasta de distribuição estática `/dist`. Na sequência, o Nginx assume esses arquivos na pasta interna `/usr/share/nginx/html` e disponibiliza a aplicação na porta `80` do container, mapeada para a porta `5173` da máquina local.

```
Máquina Local Localhost                Container Docker
┌──────────────────────┐              ┌────────────────┐
│ http://localhost:5173├─────────────►│    Nginx:80    │
└──────────────────────┘              └───────┬────────┘
                                              │ [React/Vite /dist]
                                              ▼
                                      tech_blog_frontend
```

Para compilar a imagem e subir o serviço do Front-end em primeiro ou segundo plano, execute:
```bash
# Execução padrão com logs no terminal
docker compose up --build

# Execução em segundo plano (Detached Mode)
docker compose up --build -d
```
Acesse a aplicação imediatamente em: **`http://localhost:5173`**

### 💻 Opção 2: Inicialização Nativa Local (Ambiente de Desenvolvimento)
Caso prefira rodar a suíte diretamente no ecossistema local da sua máquina, utilize os comandos do gerenciador de pacotes:

```bash
# 1. Instalação das dependências mapeadas no package.json
npm install

# 2. Execução do servidor de desenvolvimento do Vite
npm run dev
```
A aplicação ficará disponível em: `http://localhost:5173`

#### Build de Production Local (Sem Docker)
Para verificar a integridade da compilação ou gerar a build de produção diretamente na máquina sem contêineres, rode:
```bash
npm run build
```
Os arquivos otimizados e minificados serão depositados no diretório `/dist`.

---

## 🛡️ Sistema de Autenticação e Controle de Acesso

Atendendo às especificações do desafio, a aplicação valida o tráfego do usuário através do cabeçalho HTTP (`Authorization Header`). Como o back-end fornecido opera de forma simplificada e não apresenta um endpoint dedicado de autenticação/login, o Front-end utiliza o mecanismo de autorização estática existente no ecossistema:

*   **Senha Administrativa do Projeto:** `professor123`
*   **Fluxo do Aluno (Acesso Público):** Permite visualizar o feed de posts, realizar buscas por palavra-chave na API e abrir artigos para leitura completa de forma livre.
*   **Fluxo do Professor (Acesso Privado):** Ao inserir as credenciais na página de `/login`, o Front-end armazena o token de forma segura no `localStorage` do navegador. A partir deste momento, o estado global injeta esse token no cabeçalho `Authorization` de todas as requisições assíncronas privadas.

As páginas de **Criação**, **Edição** e o **Painel Admin** são blindadas por um componente guarda de rotas (`ProtectedRoute.jsx`), que redireciona tentativas de acesso por URL direta de volta para a tela de autenticação caso o token não seja detectado no navegador.

---

## 🛣️ Guia de Uso das APIs (Endpoints REST Consumidos)

As requisições disparadas pela biblioteca Axios na camada de integração realizam a comunicação direta com as seguintes rotas da API:

| Método | Endpoint | Descrição da Operação | Header de Autorização Esperado |
| :--- | :--- | :--- | :--- |
| **GET** | `/posts` | Lista todos os posts disponíveis na Home | `Authorization: aluno123` |
| **GET** | `/posts/:id` | Consulta os dados completos de um post selecionado | `Authorization: aluno123` |
| **GET** | `/posts/search?termo=Node` | Filtra posts por palavra-chave na busca | `Authorization: aluno123` |
| **POST** | `/posts` | Envia o formulário de criação de um novo post | `Authorization: professor123` |
| **PUT** | `/posts/:id` | Envia as alterações do post editado ao servidor | `Authorization: professor123` |
| **DELETE** | `/posts/:id` | Remove um post específico na página administrativa | `Authorization: professor123` |

> 💡 *Nota:* Nas operações de gravação de dados (`POST` e `PUT`), a aplicação injeta automaticamente o cabeçalho `Content-Type: application/json` para o envio correto do payload.

### 📝 Formato do Modelo de Post (JSON)
O front-end assume que o back-end retorna e processa os dados sob a seguinte estrutura de propriedades:
```json
{
  "_id": "id-do-post",
  "titulo": "Criar API",
  "conteudo": "Criando uma API utilizando Node.js",
  "autor": "Felipe Souza"
}
```

---

## 🛠️ Troubleshooting (Resolução de Problemas)

### 1. `npm` não é reconhecido como um comando válido
Verifique se a instalação do Node.js inseriu os caminhos binários de forma correta nas variáveis de ambiente do seu sistema operacional (`PATH`). Execute `node --version`. Caso o comando falhe, reinstale o Node.js e certifique-se de reiniciar o seu terminal para atualizar as permissões.

### 2. Falhas Críticas de Integridade ou Cache ao rodar `npm install`
Problemas com o cache local do gerenciador de pacotes podem corromper instalações. Limpe o cache de forma imperativa e repita o processo:
```bash
npm cache clean --force
npm install
```

### 3. A aplicação carrega, mas os posts não são exibidos (Falha de Comunicação)
* Certifique-se de que o microsserviço de Back-end está ativado e rodando com sucesso na porta `3000`.
* Abra o seu arquivo `.env` local na raiz do projeto e confirme se a linha `VITE_API_URL=http://localhost:3000` está escrita corretamente e sem espaços em branco.

### 4. Erros de Bloqueio de CORS no Navegador
Por estarem alocados em portas e origens diferentes (`5173` e `3000`), as requisições HTTP disparadas pelo navegador do usuário serão bloqueadas pelo sistema de segurança caso o Back-end não esteja explicitamente configurado com um middleware de CORS ativo para aceitar requisições provenientes da URL do Front-end.

### 5. Conflito de Porta Local: Porta 5173 já está sendo utilizada
Caso outro processo ou container antigo esteja ocupando a porta 5173 da sua máquina local, você deve derrubar a tarefa antiga ou alterar o mapeamento de chaves da propriedade `ports` (Ex: alterando para `"5174:80"`) no arquivo `docker-compose.yml` do projeto antes de tentar erguer o container novamente.

---

## 🧰 Guia Rápido de Referência de Comandos

| Objetivo Técnico | Ambiente Local Nativo | Ambiente Docker Container |
| :--- | :--- | :--- |
| **Instalar Dependências** | `npm install` | *(Executado internamente no build)* |
| **Rodar em Desenvolvimento** | `npm run dev` | `docker compose up --build` |
| **Rodar em Segundo Plano** | *N/A* | `docker compose up --build -d` |
| **Verificar Status de Serviços** | *N/A* | `docker compose ps` (ou `docker ps`) |
| **Compilar Versão Final** | `npm run build` | *(Gerado automaticamente na pasta `/dist`)* |
| **Encerrar e Limpar o Ambiente** | `Ctrl + C` | `docker compose down` |

---

## 👥 Relato de Experiências e Desafios da Equipe

### 🔄 1. A Transição da Baixa Plataforma (OutSystems) para Código Puro em React
Assim como ocorreu no desenvolvimento do Back-end, migrar a mentalidade de construção de componentes visuais do OutSystems para código puro em React representou um grande amadurecimento técnico para a equipe. Gerenciar o fluxo de ciclo de vida de componentes através de **Hooks funcionais** nos deu um controle cirúrgico sobre quando renderizar a tela, tornando a aplicação incrivelmente mais performática do que em uma solução *low-code*.

### 🏗️ 2. Gerenciamento de Estado Global sem Inflar o Bundle (Context API)
O briefing do desafio abriu margem para a utilização de ferramentas de gerenciamento de estado como Redux ou Context API. Avaliando os requisitos de agilidade do Vite, optamos estrategicamente por utilizar a **Context API** nativa do React. Isso permitiu criar o `AuthContext.jsx` para distribuir o estado de autenticação por toda a árvore de componentes de forma enxuta, sem a necessidade de instalar bibliotecas pesadas de terceiros, mantendo o tamanho do pacote final extremamente reduzido.

### 🛡️ 3. O Desafio da Proteção de Rotas e Persistência de Sessão
Desenvolver o componente `ProtectedRoute.jsx` exigiu atenção redobrada da equipe para mitigar o comportamento de "piscar" telas privadas antes do redirecionamento. Solucionamos este comportamento integrando o componente de guarda diretamente com a leitura síncrona do `localStorage` do navegador e fornecendo feedbacks visuais elegantes através do componente `Loading.jsx` enquanto o estado global de autenticação era validado.

### 🐳 4. Otimização de Infraestrutura com Imagens Multistage e Nginx
O grande marco de engenharia no Front-end foi a arquitetura de deploy contida no `Dockerfile`. Em vez de rodar o servidor de desenvolvimento do Vite dentro do container de produção (o que inflaria a imagem e traria riscos de segurança), implementamos o **Build Multistage**. O estágio de build realiza o trabalho pesado e compila o React de forma estática; o estágio de produção descarta o Node.js por completo e injeta apenas os arquivos puros de produção dentro de um servidor **Nginx Alpine** ultra-leve. O resultado foi um container extremamente seguro, veloz e pronto para distribuição em larga escala.
