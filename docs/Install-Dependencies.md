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
npx prisma migrate dev
npx prisma generate
```

🚀 Run Prisma Migrations

After defining your User model in prisma/schema.prisma, you need to run Prisma Migrate to create the necessary tables in your database.

Step1: Run Prisma migrate
This command will:

Generate a migration file in the prisma/migrations folder.
Apply the migration to your database, creating the User table.

```bash
npx prisma migrate dev --name add-user-schema
```

Step 2: Verify the Migration
Check the prisma/migrations folder to ensure the migration file was created.
Open your database (e.g., MySQL, PostgreSQL) and verify that the User table was created with the correct columns.

Step 3: Regenerate the Prisma Client
After running the migration, regenerate the Prisma Client to ensure it reflects the latest schema changes:

```bash
npx prisma generate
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
