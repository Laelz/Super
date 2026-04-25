# Clinic SaaS MVP

MVP SaaS para clinicas e consultorios pequenos com:

- Backend em Bun + Hono + Drizzle + Better Auth
- Frontend em React + Vite
- PostgreSQL
- PostgreSQL na porta `5433`
- Docker Compose para ambiente completo

## Arquitetura

```text
.
├── .env.example
├── docker-compose.yml
├── README.md
└── apps
    ├── api
    │   ├── Dockerfile
    │   ├── drizzle
    │   │   └── 0000_init.sql
    │   ├── drizzle.config.ts
    │   ├── package.json
    │   ├── tsconfig.json
    │   └── src
    │       ├── db
    │       │   ├── client.ts
    │       │   ├── migrate.ts
    │       │   ├── schema.ts
    │       │   └── seed.ts
    │       ├── lib
    │       │   ├── auth.ts
    │       │   ├── env.ts
    │       │   ├── errors.ts
    │       │   ├── helpers.ts
    │       │   └── validation.ts
    │       ├── middlewares
    │       │   ├── auth.ts
    │       │   └── error-handler.ts
    │       ├── modules
    │       │   ├── appointments
    │       │   ├── auth
    │       │   ├── dashboard
    │       │   ├── medical-records
    │       │   ├── patients
    │       │   ├── payments
    │       │   └── professionals
    │       └── index.ts
    └── web
        ├── Dockerfile
        ├── index.html
        ├── package.json
        ├── tsconfig.json
        ├── vite.config.ts
        └── src
            ├── components
            ├── hooks
            ├── lib
            ├── pages
            ├── styles
            ├── App.tsx
            └── main.tsx
```

## Como rodar do zero

1. Copie `.env.example` para `.env`.
2. Ajuste o segredo `BETTER_AUTH_SECRET`.
3. Suba o ambiente:

```bash
docker compose up --build
```

4. Acesse:

- Frontend: `http://localhost:5173`
- API: `http://localhost:3000`
- Healthcheck: `http://localhost:3000/health`

## Dev Container

O projeto agora inclui `/.devcontainer` com:

- Bun pronto para backend e frontend
- Docker CLI dentro do container para usar `docker compose`
- `postgresql-client` para inspecionar o banco
- extensoes VS Code focadas em TypeScript, React, Docker e PostgreSQL

Extensoes instaladas automaticamente no devcontainer:

- `oven.bun-vscode`
- `dbaeumer.vscode-eslint`
- `esbenp.prettier-vscode`
- `ms-azuretools.vscode-docker`
- `ms-ossdata.vscode-postgresql`
- `yoavbls.pretty-ts-errors`
- `usernamehw.errorlens`
- `eamodio.gitlens`

## Scripts uteis

### Backend

```bash
docker compose exec api bun run db:migrate
docker compose exec api bun run db:seed
docker compose exec api bun run lint
```

### Frontend

```bash
docker compose exec web bun run build
```

## Rotas principais da API

```text
GET    /health
GET    /api/auth/*
POST   /api/auth/*

POST   /api/v1/auth/register-clinic
GET    /api/v1/auth/session

GET    /api/v1/dashboard

GET    /api/v1/patients
POST   /api/v1/patients
PUT    /api/v1/patients/:id
DELETE /api/v1/patients/:id

GET    /api/v1/professionals
POST   /api/v1/professionals
PUT    /api/v1/professionals/:id
DELETE /api/v1/professionals/:id

GET    /api/v1/appointments
POST   /api/v1/appointments
PUT    /api/v1/appointments/:id
DELETE /api/v1/appointments/:id

GET    /api/v1/medical-records
POST   /api/v1/medical-records
PUT    /api/v1/medical-records/:id
DELETE /api/v1/medical-records/:id

GET    /api/v1/payments
POST   /api/v1/payments
PUT    /api/v1/payments/:id
DELETE /api/v1/payments/:id
```

## Regras de negócio do MVP

- Todo acesso autenticado carrega `clinicId` na sessão.
- Todas as consultas de dados do backend filtram por `clinic_id`.
- O primeiro usuário da clínica nasce com papel `admin`.
- Demais usuários podem ser tratados como `collaborator`.
- O prontuário foi mantido simples para preservar foco comercial no MVP.

## MVP entregue

- Cadastro de clinica com criacao do administrador
- Login com email e senha
- Dashboard com metricas basicas
- CRUD de pacientes
- CRUD de profissionais
- Agenda de consultas com status
- Registro simples de atendimento
- Financeiro basico com pagamentos
- Isolamento de tenant por `clinic_id`
