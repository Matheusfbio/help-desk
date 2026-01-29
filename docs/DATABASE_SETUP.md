# Configuração do Banco de Dados PostgreSQL

## Iniciar o Container

```bash
docker-compose up -d
```

## Criar Usuário e Banco (se necessário)

```bash
# Criar usuário
docker exec helpdesk-db psql -U postgres -c "CREATE USER helpdesk WITH PASSWORD 'Alegri@18';"

# Conceder privilégios
docker exec helpdesk-db psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE helpdesk TO helpdesk;"
```

## Testar Conexão

```bash
docker exec helpdesk-db psql -U helpdesk -d helpdesk -c '\l'
```

## Configurações DBeaver

- **Host**: localhost
- **Port**: 5434
- **Database**: helpdesk
- **Username**: helpdesk
- **Password**: Alegri@18

## Para Novo Banco

1. Altere as variáveis no `docker-compose.yml`:
   - `POSTGRES_DB`
   - `POSTGRES_USER`
   - `POSTGRES_PASSWORD`
   - `container_name`
   - `ports` (se necessário)

2. Execute: `docker-compose up -d`

---

# Tornar o usuário helpdesk proprietário do banco

docker exec helpdesk-db psql -U postgres -c "ALTER DATABASE helpdesk OWNER TO helpdesk;"

# Conceder todas as permissões no schema public

docker exec helpdesk-db psql -U postgres -d helpdesk -c "GRANT ALL ON SCHEMA public TO helpdesk;"

# Conceder permissões em tabelas e sequências existentes

docker exec helpdesk-db psql -U postgres -d helpdesk -c "GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO helpdesk;"
docker exec helpdesk-db psql -U postgres -d helpdesk -c "GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO helpdesk;"
