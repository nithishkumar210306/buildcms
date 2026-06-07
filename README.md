# 🏗 Smart Construction Management System (SmartCMS)

> Industry-ready SaaS platform for end-to-end construction project management — built with Next.js, Spring Boot, PostgreSQL, MongoDB, Redis, and Docker.

---

## 🚀 Quick Start (One Command)

```bash
# Clone and deploy locally with Docker
git clone https://github.com/your-org/smart-cms.git
cd smart-cms
./scripts/deploy.sh local
```

Access the app:
| Service | URL |
|---|---|
| **Frontend** | http://localhost:3000 |
| **Backend API** | http://localhost:8080/api |
| **Swagger UI** | http://localhost:8080/api/swagger-ui.html |
| **Nginx** | http://localhost:80 |

**Demo credentials:** `admin@smartcms.com` / `password123`

---

## 🏛 Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Nginx (Port 80/443)                      │
│                    Reverse Proxy + Load Balancer                 │
└────────────────┬─────────────────────────┬──────────────────────┘
                 │                         │
    ┌────────────▼──────────┐   ┌──────────▼──────────┐
    │   Next.js Frontend    │   │  Spring Boot Backend  │
    │   (Port 3000)         │   │  (Port 8080)          │
    │                       │   │                       │
    │  - Dashboard          │   │  - REST APIs          │
    │  - Projects UI        │   │  - JWT Auth           │
    │  - Cost Estimator     │   │  - WebSockets         │
    │  - Task Tracker       │   │  - Spring Security    │
    └───────────────────────┘   └──────────┬────────────┘
                                           │
              ┌──────────────┬─────────────┼─────────────┐
              │              │             │             │
    ┌─────────▼──┐  ┌────────▼──┐  ┌──────▼───┐  ┌──────▼──┐
    │ PostgreSQL │  │  MongoDB  │  │  Redis   │  │  AWS S3  │
    │ (Primary)  │  │  (Docs)   │  │ (Cache)  │  │ (Files)  │
    └────────────┘  └───────────┘  └──────────┘  └─────────┘
```

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React 18, TailwindCSS, Zustand, React Query, Recharts |
| Backend | Spring Boot 3.2, Spring Security, Spring Data JPA |
| Auth | JWT (Access + Refresh tokens), BCrypt |
| Database | PostgreSQL 16 (primary), MongoDB 7 (documents), Redis 7 (cache) |
| Storage | AWS S3 |
| Realtime | WebSockets (STOMP over SockJS) |
| Migrations | Flyway |
| API Docs | Springdoc OpenAPI / Swagger UI |
| Container | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Infra | AWS EC2, RDS, ElastiCache, S3, ECR (Terraform) |

---

## 🏗 Features

### ✅ Implemented
- **Multi-tenant SaaS** — tenant isolation with `tenant_id` on all entities
- **JWT Authentication** — register, login, refresh tokens, role-based access
- **Role-Based Access Control** — Admin, Customer, Contractor, Worker
- **Project Management** — full CRUD, status tracking, delay detection
- **AI Cost Estimation Engine** — material quantities, city multipliers, floor multipliers, quality tiers
- **Task Management** — task CRUD with progress tracking by phase
- **Contractor Marketplace** — ratings, reviews, hire flow
- **Worker Management** — attendance tracking, wage calculation
- **Budget Tracking** — estimated vs actual, cash flow, alerts
- **Document Management** — upload, categorize, preview (S3 integration)
- **Real-time Notifications** — WebSocket STOMP topics per tenant
- **Dashboard** — KPIs, charts, recent activity
- **REST API** — Swagger documented, paginated
- **Database Schema** — Flyway migrations with sample data

### 🔜 Extensible
- AI delay prediction (hook in `ProjectService.updateProjectProgress`)
- AI chatbot (integrate Claude API in a `/chat` endpoint)
- Email notifications (Spring Mail configured)
- PDF report generation
- Mobile app (React Native sharing API types)

---

## 📁 Project Structure

```
smart-cms/
├── backend/                          # Spring Boot
│   ├── src/main/java/com/smartcms/
│   │   ├── config/                   # Security, WebSocket, OpenAPI, Redis
│   │   ├── controller/               # REST controllers
│   │   ├── service/                  # Business logic
│   │   ├── repository/               # JPA repositories
│   │   ├── model/
│   │   │   ├── entity/               # JPA entities
│   │   │   ├── dto/                  # Request/Response DTOs
│   │   │   └── enums/                # Role, Status enums
│   │   ├── security/                 # JWT filter, UserDetails
│   │   ├── exception/                # Global handler
│   │   └── util/                     # SecurityUtils
│   └── src/main/resources/
│       ├── application.properties
│       └── db/migration/             # Flyway SQL migrations
│
├── frontend/                         # Next.js 14
│   └── src/
│       ├── app/
│       │   ├── (auth)/login/         # Login page
│       │   └── (dashboard)/
│       │       └── dashboard/
│       │           ├── page.tsx      # Main dashboard
│       │           ├── projects/     # Projects list + detail + new
│       │           ├── estimation/   # AI cost estimator
│       │           ├── tasks/        # Task board
│       │           ├── contractors/  # Marketplace
│       │           ├── workers/      # Worker mgmt
│       │           ├── budget/       # Budget tracking
│       │           └── documents/    # File manager
│       ├── lib/                      # api.ts, utils.ts
│       ├── store/                    # Zustand auth store
│       └── types/                    # TypeScript types
│
├── docker/
│   └── nginx/nginx.conf              # Reverse proxy config
├── terraform/                        # AWS infrastructure as code
├── scripts/
│   └── deploy.sh                     # One-command deploy
├── .github/workflows/
│   └── ci-cd.yml                     # GitHub Actions pipeline
└── docker-compose.yml                # Full stack local deploy
```

---

## 🔧 Development

### Prerequisites
- Java 17+
- Node.js 20+
- Docker & Docker Compose
- Maven 3.8+

### Backend Only
```bash
cd backend
# Start dependencies
docker-compose up -d postgres mongodb redis

# Run Spring Boot
./mvnw spring-boot:run

# API: http://localhost:8080/api
# Swagger: http://localhost:8080/api/swagger-ui.html
```

### Frontend Only
```bash
cd frontend
npm install
NEXT_PUBLIC_API_URL=http://localhost:8080/api npm run dev
# http://localhost:3000
```

### Full Dev Mode
```bash
./scripts/deploy.sh dev
```

---

## 🔐 API Overview

All endpoints (except auth) require: `Authorization: Bearer <token>`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register user |
| POST | `/auth/login` | Login → tokens |
| GET | `/projects` | List projects (paginated) |
| POST | `/projects` | Create project |
| GET | `/projects/{id}` | Get project |
| PATCH | `/projects/{id}/status` | Update status |
| POST | `/estimation/calculate` | AI cost estimate |
| GET | `/contractors` | List contractors |
| GET | `/workers` | List workers |
| GET | `/tasks/project/{id}` | Tasks by project |

Full docs → **Swagger UI** at `/api/swagger-ui.html`

---

## 🐳 Docker Commands

```bash
# Start everything
docker-compose up -d

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Restart a service
docker-compose restart backend

# Stop everything
docker-compose down

# Stop + wipe all data
docker-compose down -v
```

---

## ☁️ AWS Deployment

```bash
# 1. Configure AWS CLI
aws configure

# 2. Init Terraform
cd terraform
terraform init
terraform plan -var="db_password=YOUR_PASS" -var="jwt_secret=YOUR_SECRET"
terraform apply

# 3. Push images to ECR (done automatically by GitHub Actions on push to main)

# 4. SSH to EC2 and start
ssh ec2-user@YOUR_EC2_IP
cd /opt/smartcms
docker-compose up -d
```

---

## 🧪 Sample API Test

```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test1234","role":"CUSTOMER","tenantSubdomain":"demo"}'

# Login
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@smartcms.com","password":"password123"}' \
  | jq -r '.data.accessToken')

# Cost estimate
curl -X POST http://localhost:8080/api/estimation/calculate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"buildingType":"RESIDENTIAL_HOUSE","builtUpAreaSqft":2000,"numberOfFloors":2,"city":"Chennai","constructionQuality":"STANDARD"}'
```

---

## 📊 Database Schema

Primary tables (PostgreSQL):
- `tenants` — multi-tenant organizations
- `users` — all roles with tenant_id
- `projects` — construction projects
- `tasks` — project tasks with progress
- `task_progress` — progress updates with images
- `contractors` — contractor profiles
- `project_contractors` — project-contractor assignments
- `contractor_reviews` — ratings and reviews
- `workers` — worker registry
- `worker_attendance` — daily attendance + wages
- `material_estimates` — estimated vs actual materials
- `budget_transactions` — income/expense ledger
- `notifications` — in-app notification log

Document store (MongoDB):
- `project_documents` — file metadata

---

## 📄 License

MIT License — © 2024 SmartCMS
