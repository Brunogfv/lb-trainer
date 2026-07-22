# LB Trainer - AGENTS.md

## Projeto
Plataforma para personal trainers: gestão de alunos, treinos, progresso e financeiro.

## Stack
- Backend: Java 21, Spring Boot 3, Maven
- Mobile: React Native, Expo, TypeScript
- Web: React, Vite, TypeScript, Tailwind CSS
- DB: PostgreSQL, Flyway
- Infra: Docker, Railway, Supabase

## Comandos

### Backend
```bash
# Build
cd backend && mvn clean compile

# Testes
cd backend && mvn test

# Rodar
cd backend && mvn spring-boot:run
```

### Mobile
```bash
cd mobile && npm run start
cd mobile && npm run typecheck
```

### Web
```bash
cd web && npm run dev
cd web && npm run build
```

### Docker
```bash
cd infra/docker && docker-compose up
cd infra/docker && docker-compose down
```

## Convenções

### Commits
- feat: nova funcionalidade
- fix: correção de bug
- refactor: refatoração
- test: testes
- docs: documentação
- infra: infraestrutura/docker/ci

### Branches
- main: produção
- develop: desenvolvimento
- feature/<nome>: nova feature
- fix/<nome>: correção

### Código
- Backend: Clean Architecture (pacotes por domínio)
- Mobile/Web: React Query + Zustand + Axios
- TypeScript strict mode habilitado
- Validar com `npm run typecheck` antes de commits
