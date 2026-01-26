# Instalação de Dependências - Help Desk

## Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- PostgreSQL

## Instalação Completa

### 1. Instalar todas as dependências

```bash
npm install
```

### 2. Dependências de Produção

```bash
npm install express @prisma/client @prisma/adapter-pg bcrypt cors dotenv jsonwebtoken pg
```

### 3. Dependências de Desenvolvimento

```bash
npm install --save-dev typescript @types/node @types/express @types/bcrypt @types/cors @types/jsonwebtoken @types/pg nodemon prisma ts-node tsx
```

### 4. Configurar TypeScript

```bash
npx tsc --init
```

### 5. Configurar Prisma

```bash
npx prisma generate
npx prisma migrate dev
```

## Scripts Disponíveis

- `npm run dev` - Executar em modo desenvolvimento
- `npm run build` - Compilar TypeScript
- `npm start` - Executar aplicação

## Variáveis de Ambiente

Crie um arquivo `.env` com:

```
DATABASE_URL="postgresql://usuario:senha@localhost:5432/helpdesk"
JWT_SECRET="sua_chave_secreta"
PORT=3000
```
