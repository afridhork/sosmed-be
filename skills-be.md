# Backend Skills – GraphQL Project Stack

Daftar skill dan konsep untuk proyek backend berbasis NestJS + GraphQL (sosmed-be).

---

## 1. NestJS

- Arsitektur backend modular dan scalable
- Modules, Controllers, Providers, Guards, Interceptors
- Pola Dependency Injection
- Manajemen konfigurasi environment

## 2. Apollo Server (GraphQL Module)

- Pendekatan schema-first atau code-first
- Queries, Mutations, dan Subscriptions
- Implementasi Resolvers
- Context (auth, dataloaders, request-scoped)
- Error handling di GraphQL

## 3. PostgreSQL

- Desain database relasional
- Normalisasi & relasi (1:1, 1:n, n:n)
- Dasar indexing & performa
- Dasar query optimization

## 4. Prisma ORM

- Pemodelan Prisma schema
- Alur migration
- Operasi CRUD
- Penanganan relasi
- Penggunaan Prisma Client di dalam services

## 5. JWT Authentication

- Pembuatan & verifikasi access token
- Implementasi Guard
- Alur auth (register, login, protected routes)
- Token expiration & refresh strategy

## 6. bcrypt

- Password hashing
- Password comparison
- Best practice keamanan (salt rounds, jangan simpan plain password)

## 7. DataLoader

- Mengatasi N+1 problem di GraphQL
- Batching & caching
- Integrasi dengan request context

## 8. Docker

- Pembuatan Dockerfile
- Docker Compose untuk multi-service
- Container untuk PostgreSQL + Backend
- Manajemen environment variable di container

## 9. Swagger (REST fallback – opsional)

- Generasi dokumentasi API
- Integrasi validasi DTO
- Testing endpoint REST
- Arsitektur hybrid REST + GraphQL

## 10. GraphQL Playground / Apollo Sandbox

- Testing query & mutation
- Eksplorasi schema
- Testing header autentikasi
- Debug operasi GraphQL

---

## Konsep Teknik Tambahan

- Prinsip Clean Architecture
- DTO & validation pipes
- Exception filters
- Dasar logging & monitoring
- Rate limiting & security middleware
- Dasar CI/CD

---

## Hasil yang Diharapkan

Setelah menguasai stack ini:

- Arsitektur GraphQL full-stack
- Alur autentikasi siap production
- Query database yang efisien
- Dokumentasi & alat testing API
- Deployment backend ter-containerisasi

Stack ini mempersiapkan untuk backend engineering dengan arsitektur GraphQL-first.
