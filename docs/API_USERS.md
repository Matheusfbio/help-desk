## Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **Prisma** - ORM para banco de dados
- **TypeScript** - Tipagem estática

## Código Completo

```typescript
import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

// Endpoint para criar usuário
router.post("/users", async (req, res) => {
  try {
    await prisma.user.create({
      data: req.body,
    });
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ error: "User creation failed", details: error });
  }
});

// Endpoint para listar usuários
router.get("/users", async (req, res) => {
  const dataUsers = await prisma.user.findMany();
  res.json(dataUsers);
  console.log(dataUsers);
});

// Endpoint para atualizar usuário
router.patch("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role } = req.body;
  try {
    const updateUser = await prisma.user.update({
      data: {
        name,
        email,
        password,
        role,
      },
      where: {
        id: String(id),
      },
    });
    res.json(updateUser);
    console.log(updateUser);
  } catch (error) {
    res.status(500).json({ error: "User update failed", details: error });
  }
});

export default router;
```

## Explicação Detalhada do Código

### 1. Importações e Configuração

```typescript
import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();
```

**Explicação:**

- `Router()` do Express cria um roteador modular para organizar endpoints
- `prisma` é importado da configuração do banco de dados
- Permite separar as rotas em módulos independentes

### 2. Endpoint POST - Criar Usuário

```typescript
router.post("/users", async (req, res) => {
  try {
    await prisma.user.create({
      data: req.body,
    });
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ error: "User creation failed", details: error });
  }
});
```

**Explicação:**

- `async/await` para operações assíncronas com banco de dados
- `prisma.user.create()` insere novo registro na tabela users
- `req.body` contém os dados enviados no corpo da requisição
- `try/catch` captura erros de validação ou conexão
- Status 201 indica criação bem-sucedida
- Status 500 para erros internos do servidor

### 3. Endpoint GET - Listar Usuários

```typescript
router.get("/users", async (req, res) => {
  const dataUsers = await prisma.user.findMany();
  res.json(dataUsers);
  console.log(dataUsers);
});
```

**Explicação:**

- `findMany()` busca todos os registros da tabela users
- `res.json()` retorna os dados em formato JSON
- `console.log()` para debugging (deve ser removido em produção)
- Não há tratamento de erro explícito (ponto de melhoria)

### 4. Endpoint PATCH - Atualizar Usuário

```typescript
router.patch("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role } = req.body;
  try {
    const updateUser = await prisma.user.update({
      data: { name, email, password, role },
      where: { id: String(id) },
    });
    res.json(updateUser);
    console.log(updateUser);
  } catch (error) {
    res.status(500).json({ error: "User update failed", details: error });
  }
});
```

**Explicação:**

- `:id` é um parâmetro de rota capturado em `req.params`
- Desestruturação para extrair campos específicos do `req.body`
- `prisma.user.update()` modifica registro existente
- `where` especifica qual registro atualizar
- `String(id)` converte o parâmetro para string
- Retorna o objeto atualizado

### 5. Exportação do Módulo

```typescript
export default router;
```

**Explicação:**

- Exporta o roteador para ser usado no arquivo principal
- Permite modularização da aplicação
- Facilita manutenção e organização do código

## Conceitos Técnicos Demonstrados

### Programação Assíncrona

- Uso correto de `async/await`
- Operações não-bloqueantes com banco de dados

### Padrão REST

- POST para criação
- GET para leitura
- PATCH para atualização parcial
- URLs semânticas e consistentes

### Tratamento de Erros

- Try/catch para capturar exceções
- Status codes HTTP apropriados
- Mensagens de erro informativas

### ORM (Prisma)

- Abstração do banco de dados
- Type safety com TypeScript
- Queries declarativas e legíveis

## Exemplo de Uso

### Testando com curl:

**Criar usuário:**

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"123456","role":"USER"}'
```

**Listar usuários:**

```bash
curl http://localhost:3000/users
```

**Atualizar usuário:**

```bash
curl -X PATCH http://localhost:3000/users/USER_ID \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name"}'
```

## Observações para Entrevista

### Pontos Fortes:

- Uso de async/await para operações assíncronas
- Tratamento adequado de erros
- Estrutura RESTful
- Tipagem com TypeScript
- Uso de ORM (Prisma) para segurança

### Melhorias Possíveis:

- Validação de dados de entrada
- Hash da senha antes de salvar
- Middleware de autenticação
- Paginação na listagem
- Endpoint DELETE para remover usuários
- Validação de email único
