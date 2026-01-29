# Help Desk - Status do Projeto

## ✅ Funcionalidades Implementadas

### 🔐 Sistema de Autenticação

- **Registro de usuários** (`POST /api/auth/register`)
  - Validação com Zod schema
  - Hash de senha com bcrypt
  - Criação automática com role "USER"
- **Login** (`POST /api/auth/login`)
  - Autenticação por email/senha
  - Geração de JWT tokens (access + refresh)
  - Cookies HttpOnly para segurança
- **Logout** (`POST /api/auth/logout`)
  - Limpeza de tokens do banco e cookies
- **Refresh Token** (`POST /api/auth/refresh-token`)
  - Renovação automática de access tokens

### 👤 Gerenciamento de Usuários

- **Informações do usuário** (`GET /api/user/info`)
  - Retorna dados do usuário autenticado
  - Middleware de autenticação JWT

### 🗄️ Banco de Dados

- **Prisma ORM** configurado com PostgreSQL
- **Migrations** implementadas
- **Schema** com User model (id, name, email, password, role, refreshToken)

### 🛡️ Middlewares de Segurança

- **Validação** com Zod schemas
- **Autenticação JWT** com cookies HttpOnly
- **CORS** configurado
- **Cookie Parser** para manipulação de cookies

### 📚 Documentação

- **Swagger/OpenAPI** configurado
- **Schemas** documentados para todas as rotas
- **Exemplos** de request/response

## 🏗️ Arquitetura Implementada

```
src/
├── controllers/     # Lógica de negócio
├── middlewares/     # Validação e autenticação
├── routes/          # Definição de rotas
├── utils/           # Utilitários (response helpers)
├── validation/      # Schemas Zod
└── config/          # Configurações (auth)
```

## 🔧 Tecnologias Utilizadas

- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: JWT + bcrypt + cookie-parser
- **Validation**: Zod
- **Documentation**: Swagger/OpenAPI
- **Development**: Nodemon + ts-node

## 🚀 Como Testar

### 1. Registro

```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "username": "Matheus12",
  "email": "matheus@example.com",
  "password": "Password@321",
  "password_confirmation": "Password@321"
}
```

### 2. Login

```http
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "matheus@example.com",
  "password": "Password@321"
}
```

### 3. Acessar dados do usuário

```http
GET http://localhost:3000/api/user/info
Cookie: accessToken=TOKEN_AQUI
```

## 📋 Próximos Passos

### 🎫 Sistema de Tickets (Pendente)

- [ ] Model Ticket no Prisma
- [ ] CRUD de tickets
- [ ] Relacionamento User ↔ Tickets
- [ ] Status de tickets (OPEN, IN_PROGRESS, CLOSED)

### 👥 Gerenciamento de Usuários (Pendente)

- [ ] CRUD completo de usuários
- [ ] Roles e permissões (ADMIN, USER)
- [ ] Middleware de autorização

### 🔍 Funcionalidades Extras (Futuro)

- [ ] Filtros e busca de tickets
- [ ] Notificações
- [ ] Dashboard administrativo
- [ ] Upload de arquivos

## 🌐 Endpoints Disponíveis

| Método | Endpoint                  | Descrição            | Auth |
| ------ | ------------------------- | -------------------- | ---- |
| POST   | `/api/auth/register`      | Registrar usuário    | ❌   |
| POST   | `/api/auth/login`         | Login                | ❌   |
| POST   | `/api/auth/logout`        | Logout               | ✅   |
| POST   | `/api/auth/refresh-token` | Renovar token        | ✅   |
| GET    | `/api/user/info`          | Dados do usuário     | ✅   |
| GET    | `/api-docs`               | Documentação Swagger | ❌   |

## 🔑 Variáveis de Ambiente Necessárias

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/helpdesk"
JWT_SECRET="sua_chave_secreta"
JWT_REFRESH_SECRET="sua_chave_refresh"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="24h"
PORT=3000
```
