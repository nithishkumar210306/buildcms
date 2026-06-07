-- Smart Construction Management System - Initial Schema
-- V1__initial_schema.sql

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tenants (Multi-tenant support)
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    subdomain VARCHAR(100) NOT NULL UNIQUE,
    contact_email VARCHAR(255) NOT NULL,
    contact_phone VARCHAR(20),
    company_address TEXT,
    logo_url VARCHAR(500),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    subscription_plan VARCHAR(50) DEFAULT 'BASIC',
    max_users INT DEFAULT 10,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    role VARCHAR(20) NOT NULL CHECK (role IN ('ADMIN','CUSTOMER','CONTRACTOR','WORKER')),
    profile_picture_url VARCHAR(500),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    is_email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    last_login_at TIMESTAMP,
    refresh_token TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_tenant ON users(tenant_id);
CREATE INDEX idx_users_role ON users(role);

-- Projects
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id),
    customer_id UUID NOT NULL REFERENCES users(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    building_type VARCHAR(50),
    status VARCHAR(30) NOT NULL DEFAULT 'DRAFT',
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    pin_code VARCHAR(10),
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    land_area_sqft NUMERIC(10,2),
    built_up_area_sqft NUMERIC(10,2),
    number_of_floors INT DEFAULT 1,
    estimated_budget NUMERIC(15,2),
    actual_cost NUMERIC(15,2) DEFAULT 0,
    start_date DATE,
    expected_end_date DATE,
    actual_end_date DATE,
    completion_percentage INT DEFAULT 0,
    is_delayed BOOLEAN DEFAULT FALSE,
    delay_days INT DEFAULT 0,
    predicted_cost NUMERIC(15,2),
    predicted_completion_date DATE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_projects_tenant ON projects(tenant_id);
CREATE INDEX idx_projects_customer ON projects(customer_id);
CREATE INDEX idx_projects_status ON projects(status);

-- Tasks
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    assigned_to UUID REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    start_date DATE,
    due_date DATE,
    completed_date DATE,
    completion_percentage INT DEFAULT 0,
    estimated_cost NUMERIC(15,2),
    actual_cost NUMERIC(15,2) DEFAULT 0,
    sequence_order INT DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Task Progress
CREATE TABLE task_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    reported_by UUID NOT NULL REFERENCES users(id),
    completion_percentage INT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE task_progress_images (
    progress_id UUID REFERENCES task_progress(id) ON DELETE CASCADE,
    image_url VARCHAR(500)
);

-- Contractors
CREATE TABLE contractors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id),
    user_id UUID NOT NULL REFERENCES users(id) UNIQUE,
    company_name VARCHAR(255),
    license_number VARCHAR(100) UNIQUE,
    years_of_experience INT DEFAULT 0,
    daily_rate NUMERIC(10,2),
    average_rating NUMERIC(3,2) DEFAULT 0,
    total_reviews INT DEFAULT 0,
    completed_projects INT DEFAULT 0,
    status VARCHAR(30) DEFAULT 'AVAILABLE',
    portfolio_url VARCHAR(500),
    profile_summary TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE contractor_specializations (
    contractor_id UUID REFERENCES contractors(id) ON DELETE CASCADE,
    specialization VARCHAR(100)
);

-- Project Contractors
CREATE TABLE project_contractors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id),
    contractor_id UUID NOT NULL REFERENCES contractors(id),
    contracted_amount NUMERIC(15,2),
    start_date DATE,
    end_date DATE,
    contract_scope TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Contractor Reviews
CREATE TABLE contractor_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    contractor_id UUID NOT NULL REFERENCES contractors(id),
    reviewer_id UUID NOT NULL REFERENCES users(id),
    project_id UUID REFERENCES projects(id),
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Workers
CREATE TABLE workers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id),
    project_id UUID REFERENCES projects(id),
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    skill_type VARCHAR(100),
    daily_wage NUMERIC(10,2),
    is_active BOOLEAN DEFAULT TRUE,
    aadhar_number VARCHAR(20),
    bank_account VARCHAR(50),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Worker Attendance
CREATE TABLE worker_attendance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    worker_id UUID NOT NULL REFERENCES workers(id),
    attendance_date DATE NOT NULL,
    is_present BOOLEAN DEFAULT TRUE,
    hours_worked NUMERIC(4,2) DEFAULT 8.00,
    overtime_hours NUMERIC(4,2) DEFAULT 0,
    wage_for_day NUMERIC(10,2),
    notes VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(worker_id, attendance_date)
);

-- Material Estimates
CREATE TABLE material_estimates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    material_name VARCHAR(255) NOT NULL,
    unit VARCHAR(50),
    estimated_quantity NUMERIC(12,2),
    actual_quantity NUMERIC(12,2) DEFAULT 0,
    unit_cost NUMERIC(10,2),
    estimated_total_cost NUMERIC(15,2),
    actual_total_cost NUMERIC(15,2) DEFAULT 0,
    supplier_name VARCHAR(255),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Notifications
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id),
    user_id UUID NOT NULL REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50),
    reference_id UUID,
    reference_type VARCHAR(50),
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);

-- Budget Transactions
CREATE TABLE budget_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id),
    description VARCHAR(500) NOT NULL,
    amount NUMERIC(15,2) NOT NULL,
    transaction_type VARCHAR(20) NOT NULL,
    category VARCHAR(100),
    transaction_date DATE NOT NULL,
    reference_document VARCHAR(500),
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Sample Data
INSERT INTO tenants (id, name, subdomain, contact_email, subscription_plan, max_users)
VALUES ('11111111-1111-1111-1111-111111111111', 'Demo Construction Co', 'demo', 'admin@demo.smartcms.com', 'ENTERPRISE', 100);

INSERT INTO users (id, tenant_id, name, email, password, role, is_active, is_email_verified)
VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Super Admin', 'admin@smartcms.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN', true, true),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', 'John Customer', 'customer@smartcms.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'CUSTOMER', true, true),
('cccccccc-cccc-cccc-cccc-cccccccccccc', '11111111-1111-1111-1111-111111111111', 'Raj Contractor', 'contractor@smartcms.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'CONTRACTOR', true, true);
-- Default password: password123
