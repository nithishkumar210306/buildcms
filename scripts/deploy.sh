#!/usr/bin/env bash
# deploy.sh — One-command local deploy for Smart CMS
# Usage: ./scripts/deploy.sh [local|staging|production]

set -euo pipefail

ENVIRONMENT="${1:-local}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"

RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; BLUE='\033[0;34m'; NC='\033[0m'
log()     { echo -e "${BLUE}[SmartCMS]${NC} $*"; }
success() { echo -e "${GREEN}[✓]${NC} $*"; }
warn()    { echo -e "${YELLOW}[!]${NC} $*"; }
error()   { echo -e "${RED}[✗]${NC} $*"; exit 1; }

# ── Prereqs ───────────────────────────────────────────────────────────────────
check_prereqs() {
  log "Checking prerequisites..."
  command -v docker       >/dev/null || error "Docker not installed"
  command -v docker-compose >/dev/null 2>&1 || \
    docker compose version >/dev/null 2>&1  || error "Docker Compose not installed"
  success "Prerequisites OK"
}

# ── Local Deploy ──────────────────────────────────────────────────────────────
deploy_local() {
  log "Deploying SmartCMS locally (Docker Compose)..."

  cd "$ROOT_DIR"

  # Check for .env
  if [ ! -f .env.local ]; then
    warn "No .env.local found — creating from template"
    cat > .env.local << 'EOF'
POSTGRES_URL=jdbc:postgresql://postgres:5432/smartcms
POSTGRES_USER=smartcms
POSTGRES_PASSWORD=smartcms123
MONGODB_URI=mongodb://smartcms:smartcms123@mongodb:27017/smartcms_docs?authSource=admin
REDIS_HOST=redis
REDIS_PORT=6379
JWT_SECRET=U21hcnRDTVMtU3VwZXItU2VjcmV0LUtleS0yMDI0LVByb2R1Y3Rpb24tUmVhZHktMjU2Yml0
CORS_ORIGINS=http://localhost:3000
ALLOWED_ORIGINS=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_WS_URL=http://localhost:8080/api/ws
EOF
    success "Created .env.local"
  fi

  # Pull or build
  log "Building Docker images..."
  docker-compose build --parallel

  # Start services
  log "Starting services..."
  docker-compose up -d postgres mongodb redis

  log "Waiting for databases to be ready..."
  sleep 10

  docker-compose up -d backend
  log "Waiting for backend to start (this takes ~60s)..."

  # Wait for backend health
  local max_attempts=30
  local attempt=0
  until docker-compose exec -T backend wget -qO- http://localhost:8080/api/actuator/health 2>/dev/null | grep -q '"status":"UP"'; do
    attempt=$((attempt + 1))
    if [ $attempt -ge $max_attempts ]; then
      warn "Backend health check timed out — check logs: docker-compose logs backend"
      break
    fi
    echo -n "."
    sleep 5
  done
  echo ""

  docker-compose up -d frontend nginx

  success "SmartCMS is running!"
  echo ""
  echo "  📱 Frontend:  http://localhost:3000"
  echo "  🔧 Backend:   http://localhost:8080/api"
  echo "  📖 Swagger:   http://localhost:8080/api/swagger-ui.html"
  echo "  🌐 Nginx:     http://localhost:80"
  echo ""
  echo "  Demo login:"
  echo "    Email:    admin@smartcms.com"
  echo "    Password: password123"
  echo ""
  echo "  Useful commands:"
  echo "    docker-compose logs -f backend    # Backend logs"
  echo "    docker-compose logs -f frontend   # Frontend logs"
  echo "    docker-compose down               # Stop all"
  echo "    docker-compose down -v            # Stop + remove volumes"
}

# ── Dev mode (no docker for frontend/backend) ─────────────────────────────────
deploy_dev() {
  log "Starting dev mode (databases in Docker, app running natively)..."
  cd "$ROOT_DIR"

  docker-compose up -d postgres mongodb redis
  success "Databases started"

  log "Starting backend (Spring Boot)..."
  cd backend
  ./mvnw spring-boot:run \
    -Dspring-boot.run.jvmArguments="-Xmx512m" \
    -Dspring-boot.run.profiles=dev &
  BACKEND_PID=$!

  log "Starting frontend (Next.js dev server)..."
  cd ../frontend
  NEXT_PUBLIC_API_URL=http://localhost:8080/api npm run dev &
  FRONTEND_PID=$!

  success "Dev servers started!"
  echo "  Frontend: http://localhost:3000"
  echo "  Backend:  http://localhost:8080/api"
  echo "  Swagger:  http://localhost:8080/api/swagger-ui.html"
  echo ""
  echo "  Press Ctrl+C to stop all"

  trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; docker-compose stop postgres mongodb redis; exit 0" SIGINT SIGTERM
  wait
}

# ── Main ──────────────────────────────────────────────────────────────────────
echo ""
echo "  ┌─────────────────────────────────────────┐"
echo "  │   🏗  Smart Construction Management      │"
echo "  │       System — Deploy Script             │"
echo "  └─────────────────────────────────────────┘"
echo ""

check_prereqs

case "$ENVIRONMENT" in
  local|docker) deploy_local ;;
  dev)          deploy_dev ;;
  *)
    error "Unknown environment: $ENVIRONMENT. Use: local | dev"
    ;;
esac
