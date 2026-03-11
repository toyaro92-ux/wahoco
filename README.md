# Harambee DMV

Production-oriented SaaS starter monorepo for the Harambee DMV platform.

## Stack
- Next.js
- FastAPI
- PostgreSQL
- Redis
- Docker Compose

## Run locally

1. Copy `.env.example` to `.env`
2. Run `docker compose up --build`
3. API: `http://localhost:8000`
4. Web: `http://localhost:3000`

## Initial focus
- auth foundation
- community and profile models
- business directory foundation
- Dockerized local development