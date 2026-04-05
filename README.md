# 📋 Crud PAM

Aplicativo mobile de cadastro de pessoas desenvolvido em **React Native com Expo**, consumindo uma **API REST fake** criada com Json-Server. O projeto implementa todas as operações CRUD (Create, Read, Update e Delete) e foi desenvolvido como atividade prática da disciplina de Programação de Aplicativos Mobile II — ETEC Bento Quirino.

---

## 📱 Descrição do Projeto

O **MeuCrud** é um aplicativo mobile que permite gerenciar um cadastro de pessoas. O usuário pode:

- **Listar** todas as pessoas cadastradas
- **Cadastrar** uma nova pessoa (nome, sobrenome e e-mail)
- **Editar** os dados de uma pessoa existente
- **Deletar** um cadastro

A comunicação entre o app e o servidor é feita via requisições HTTP (`fetch`) para uma API REST local, exposta publicamente através de um túnel criado com o ClouFlared.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| React Native | 0.83.2 | Framework mobile |
| Expo | ~55.0.8 | Ambiente de desenvolvimento |
| React | 19.2.0 | Biblioteca de UI |
| React Navigation (Native Stack) | ^7.x | Navegação entre telas |
| Json-Server | ^1.0.0-beta.13 | API REST fake (backend) |
| Cloudflared / @expo/ngrok | — | Túnel para expor a API localmente |

---

## ⚙️ Instalação

### Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- [Git](https://git-scm.com/)

### Passos

**1. Clone o repositório:**

```bash
git clone https://github.com/anajuca/MeuCrud.git
cd MeuCrud
```

**2. Instale as dependências do app:**

```bash
npm install
```

**3. Instale o Json-Server** (caso ainda não tenha):

```bash
npm install -g json-server
```

**4. Instale o Cloudflared** (caso ainda não tenha):

```bash
npm install cloudflared
```

---

## ▶️ Execução

O projeto possui **dois processos** que precisam rodar simultaneamente: o servidor fake (backend) e o aplicativo (frontend).

### 1. Iniciar o servidor Json-Server

Na raiz do projeto, acesse a pasta `backend` e execute:

```bash
cd backend
npx json-server --watch database.json --port 3000
```

A API ficará disponível em: `http://localhost:3000/people`

### 2. Criar o túnel com CloudFlared

Em um **novo terminal**, execute:

```bash
npx cloudflared tunnel --url http://localhost:3000
```

A API ganha uma porta segura em:

```
https://random.trycloudflare.com
```

### 3. Iniciar o aplicativo

Em um **novo terminal**, na raiz do projeto:

```bash
npx expo start
```

Aperte a tecla 'w' para utilizar a versão web do aplicativo ou copie o link web e utilize a extensão MobileView (essa medida deve ser tomada devido à problemas com a atualização do ExpoGo nos dispositivos móveis).

---

## 💡 Explicação da Solução

### Arquitetura

O projeto segue uma arquitetura em camadas, separando responsabilidades:

```
MeuCrud/
├── src/
│   ├── servers/
│   │   ├── configApi.js       # URL centralizada da API
│   │   └── peopleCrud.js      # Funções CRUD (fetch)
│   ├── screens/
│   │   ├── HomeScreen.js      # Tela principal com listagem
│   │   └── AddEditScreen.js   # Tela de cadastro e edição
│   ├── components/
│   │   └── CardPersonal.js    # Componente de card de cada pessoa
│   └── styles/
│       └── styles.js          # Estilos centralizados
├── backend/
│   └── database.json          # Banco de dados do Json-Server
└── App.js                     # Configuração de navegação
```

### Camada de API (`src/servers/`)

- **`configApi.js`** centraliza a URL base da API, evitando repetição de código e facilitando a troca de endpoint.
- **`peopleCrud.js`** expõe quatro funções assíncronas que encapsulam as requisições HTTP:

| Função | Método HTTP | Endpoint |
|---|---|---|
| `getPeople()` | GET | `/people` |
| `createPerson(person)` | POST | `/people` |
| `updatePerson(id, person)` | PUT | `/people/:id` |
| `deletePerson(id)` | DELETE | `/people/:id` |

### Telas (`src/screens/`)

- **`HomeScreen`** usa `useState` para armazenar a lista de pessoas e `useEffect` para carregá-la ao abrir a tela. Renderiza os itens com `FlatList` por ser uma lista otimizada para mobile, e cada item é exibido pelo componente `CardPersonal`.
- **`AddEditScreen`** funciona em **dois modos** com o mesmo formulário: se receber `route.params.person`, entra em modo de edição (chama `updatePerson`); caso contrário, entra em modo de criação (chama `createPerson`). Após salvar, retorna automaticamente para a tela anterior com `navigation.goBack()`.

### Navegação

A navegação entre telas é gerenciada pelo **React Navigation** (`native-stack`), configurado no `App.js`, com as rotas `Home` e `AddEdit`.

### Backend Fake

O **Json-Server** lê o arquivo `database.json` e expõe automaticamente endpoints REST completos. O **Localtunnel** cria um túnel HTTPS público para que o aplicativo mobile (rodando no celular) consiga acessar a API local da máquina de desenvolvimento.

---

## 🩰 Autoria

Feito por [**Ana Júlia**](https://github.com/anajuca).  

## 🎥 Vídeo explicativo

https://drive.google.com/file/d/1hVQlFXPfon8xx1SaBLiA5F5S-LPDs8nd/view?usp=sharing
