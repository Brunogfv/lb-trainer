# LB Trainer

Plataforma profissional para personal trainers brasileiros gerenciarem seus alunos, treinos e progresso.

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Backend | Java 21, Spring Boot 3, Spring Security, JWT, Spring Data JPA |
| Database | PostgreSQL, Flyway |
| Mobile | React Native, Expo, TypeScript |
| Web | React, Vite, TypeScript, Tailwind CSS |
| Infra | Docker, Railway, Supabase |

## Estrutura

```
lb-trainer/
├── backend/          # API REST (Spring Boot)
├── mobile/           # App cliente (React Native / Expo)
├── web/              # Painel do trainer (React / Vite)
├── infra/            # Docker, CI/CD
└── docs/             # Documentação arquitetural
```

## Sprints

| Sprint | Foco | Backend | Web | Mobile |
|--------|------|---------|-----|--------|
| S0 | Setup (estrutura, Docker, CI/CD) | ✅ | ✅ | ✅ |
| S1 | Auth (registro, login, JWT) | ✅ | ✅ | ✅ |
| S2 | Biblioteca de exercícios | ✅ | ✅ | ✅ |
| S3 | Gestão de alunos | ✅ | ✅ | ✅ |
| S4 | Planos de treino | ✅ | ✅ | ✅ |
| S5 | Sessões e log de séries | ✅ | ⬜ | ✅ |
| S6 | Evolução e progresso | ✅ | ✅ | ✅ |
| S7 | Mobile (telas cliente) | — | — | ✅ |
| S8 | Mobile (gestão trainer) | — | — | ✅ |
| S9 | Painel web completo | — | ✅ | — |
| S10 | Financeiro | ✅ | ✅ | ✅ |
| S11 | Notificações push | ✅ | — | ✅ |

> ✅ = implementado · ⬜ = pendente · — = não se aplica

## Testes

| Projeto | Framework | Testes | Status |
|---------|-----------|--------|--------|
| Backend | JUnit 5 + Mockito | 55 | ✅ |
| Web | Vitest + Testing Library | 101 | ✅ |
| Mobile | Jest + Testing Library | 112 | ✅ |
| **Total** | | **268** | ✅ |

```bash
# Backend
cd backend && mvn test

# Web
cd web && npm run test

# Mobile
cd mobile && npm run test
```

## Como rodar

### Backend

```bash
cd backend
mvn spring-boot:run
```

### Mobile

```bash
cd mobile
npm install
npx expo start
```

### Web

```bash
cd web
npm install
npm run dev
```

### Docker

```bash
cd infra/docker
docker-compose up
```
