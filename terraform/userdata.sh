#!/bin/bash
# userdata.sh — EC2 bootstrap script for Smart CMS

set -e
exec > >(tee /var/log/user-data.log | logger -t user-data) 2>&1
echo "=== SmartCMS Bootstrap: $(date) ==="

# ── System Updates ────────────────────────────────────────────────────────────
yum update -y
yum install -y docker git curl wget unzip

# ── Docker ────────────────────────────────────────────────────────────────────
systemctl enable docker
systemctl start docker
usermod -aG docker ec2-user

# ── Docker Compose ────────────────────────────────────────────────────────────
curl -SL "https://github.com/docker/compose/releases/download/v2.24.5/docker-compose-linux-x86_64" \
     -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# ── AWS CLI ───────────────────────────────────────────────────────────────────
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o /tmp/awscliv2.zip
unzip /tmp/awscliv2.zip -d /tmp
/tmp/aws/install

# ── App Directory ─────────────────────────────────────────────────────────────
mkdir -p /opt/smartcms
cd /opt/smartcms

# ── Environment File ──────────────────────────────────────────────────────────
cat > /opt/smartcms/.env << 'EOF'
POSTGRES_URL=jdbc:postgresql://${rds_endpoint}/smartcms
POSTGRES_USER=smartcms
POSTGRES_PASSWORD=${db_password}
REDIS_HOST=${redis_host}
REDIS_PORT=6379
JWT_SECRET=${jwt_secret}
AWS_REGION=${aws_region}
AWS_S3_BUCKET=${s3_bucket}
CORS_ORIGINS=https://app.smartcms.com
ALLOWED_ORIGINS=https://app.smartcms.com
ECR_REGISTRY=${ecr_registry}
BACKEND_TAG=latest
FRONTEND_TAG=latest
EOF

# ── Production docker-compose ─────────────────────────────────────────────────
cat > /opt/smartcms/docker-compose.yml << 'COMPOSE'
version: '3.9'

services:
  backend:
    image: ${ecr_registry}/smart-cms-backend:${BACKEND_TAG:-latest}
    restart: unless-stopped
    env_file: .env
    environment:
      SPRING_PROFILES_ACTIVE: production
    ports:
      - "8080:8080"
    networks:
      - smartcms-net

  frontend:
    image: ${ecr_registry}/smart-cms-frontend:${FRONTEND_TAG:-latest}
    restart: unless-stopped
    environment:
      NEXT_PUBLIC_API_URL: https://app.smartcms.com/api
      NEXT_PUBLIC_WS_URL: wss://app.smartcms.com/api/ws
    ports:
      - "3000:3000"
    networks:
      - smartcms-net

  nginx:
    image: nginx:1.25-alpine
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
      - /etc/letsencrypt:/etc/letsencrypt:ro
    depends_on:
      - frontend
      - backend
    networks:
      - smartcms-net

networks:
  smartcms-net:
    driver: bridge
COMPOSE

echo "=== Bootstrap complete: $(date) ==="
