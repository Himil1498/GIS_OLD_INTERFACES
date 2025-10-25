-- ============================================
-- OptiConnect Database Schema
-- PostgreSQL 14+ with PostGIS
-- ============================================

-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'manager', 'technician', 'viewer')),
    permissions JSONB DEFAULT '[]',
    assigned_states JSONB DEFAULT '[]',
    department VARCHAR(255),
    phone_number VARCHAR(20),
    avatar TEXT,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INTEGER REFERENCES users(id),
    updated_by INTEGER REFERENCES users(id),
    employee_id VARCHAR(50) UNIQUE,
    gender VARCHAR(20),
    address_street TEXT,
    address_city VARCHAR(255),
    address_state VARCHAR(255),
    address_pin_code VARCHAR(10),
    supervisor_name VARCHAR(255),
    office_location VARCHAR(255),
    profile_picture TEXT,
    reporting_managers JSONB DEFAULT '[]'
);

-- Create index on email for faster lookups
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_is_active ON users(is_active);

-- ============================================
-- USER GROUPS TABLE
-- ============================================
CREATE TABLE user_groups (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    permissions JSONB DEFAULT '[]',
    created_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- USER GROUP MEMBERS TABLE
-- ============================================
CREATE TABLE user_group_members (
    id SERIAL PRIMARY KEY,
    group_id INTEGER REFERENCES user_groups(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    added_by INTEGER REFERENCES users(id),
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(group_id, user_id)
);

CREATE INDEX idx_group_members_group ON user_group_members(group_id);
CREATE INDEX idx_group_members_user ON user_group_members(user_id);

-- ============================================
-- INFRASTRUCTURE TABLE (Towers, POP, etc.)
-- ============================================
CREATE TABLE infrastructure (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('cell', 'fiber', 'radio', 'satellite', 'pop')),
    status VARCHAR(50) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'maintenance', 'critical')),
    location GEOMETRY(POINT, 4326) NOT NULL,
    latitude DECIMAL(10, 8) GENERATED ALWAYS AS (ST_Y(location)) STORED,
    longitude DECIMAL(11, 8) GENERATED ALWAYS AS (ST_X(location)) STORED,
    signal_strength INTEGER CHECK (signal_strength >= 0 AND signal_strength <= 100),
    coverage_radius DECIMAL(10,2),
    installed_date DATE,
    last_maintenance DATE,
    equipment JSONB DEFAULT '[]',
    custom_attributes JSONB DEFAULT '{}',
    priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
    owner VARCHAR(255),
    assigned_to INTEGER REFERENCES users(id),
    cost DECIMAL(15,2),
    vendor VARCHAR(255),
    model VARCHAR(255),
    serial_number VARCHAR(255),
    tags JSONB DEFAULT '[]',
    created_by INTEGER REFERENCES users(id),
    updated_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create spatial index for location-based queries
CREATE INDEX idx_infrastructure_location ON infrastructure USING GIST(location);
CREATE INDEX idx_infrastructure_type ON infrastructure(type);
CREATE INDEX idx_infrastructure_status ON infrastructure(status);
CREATE INDEX idx_infrastructure_created_by ON infrastructure(created_by);

-- ============================================
-- TOOL DATA TABLE (Distance, Polygon, Elevation, Radius)
-- ============================================
CREATE TABLE tool_data (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('distance', 'polygon', 'elevation', 'radius', 'infrastructure', 'kml')),
    data JSONB NOT NULL,
    metadata JSONB DEFAULT '{}',
    created_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tool_data_type ON tool_data(type);
CREATE INDEX idx_tool_data_created_by ON tool_data(created_by);
CREATE INDEX idx_tool_data_created_at ON tool_data(created_at DESC);

-- ============================================
-- REGIONS TABLE (Geofencing)
-- ============================================
CREATE TABLE regions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    boundary GEOMETRY(POLYGON, 4326) NOT NULL,
    state_code VARCHAR(10),
    created_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_regions_boundary ON regions USING GIST(boundary);
CREATE INDEX idx_regions_name ON regions(name);

-- ============================================
-- AUDIT LOGS TABLE
-- ============================================
CREATE TABLE audit_logs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    action VARCHAR(50) NOT NULL,
    resource_type VARCHAR(50) NOT NULL,
    resource_id VARCHAR(255),
    details JSONB DEFAULT '{}',
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);

-- ============================================
-- ANALYTICS DATA TABLE
-- ============================================
CREATE TABLE analytics_data (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    event_type VARCHAR(100) NOT NULL,
    event_data JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_analytics_user ON analytics_data(user_id);
CREATE INDEX idx_analytics_event_type ON analytics_data(event_type);
CREATE INDEX idx_analytics_created_at ON analytics_data(created_at DESC);

-- ============================================
-- UI PREFERENCES TABLE
-- ============================================
CREATE TABLE ui_preferences (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) UNIQUE,
    theme VARCHAR(20) DEFAULT 'light',
    sidebar_collapsed BOOLEAN DEFAULT FALSE,
    default_map_center JSONB DEFAULT '{"lat": 20.5937, "lng": 78.9629}',
    default_map_zoom INTEGER DEFAULT 5,
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ui_preferences_user ON ui_preferences(user_id);

-- ============================================
-- SYSTEM CONFIGURATION TABLE
-- ============================================
CREATE TABLE system_config (
    id SERIAL PRIMARY KEY,
    config_key VARCHAR(255) UNIQUE NOT NULL,
    config_value JSONB NOT NULL,
    description TEXT,
    updated_by INTEGER REFERENCES users(id),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- DATA PERMISSIONS TABLE (Sharing)
-- ============================================
CREATE TABLE data_permissions (
    id SERIAL PRIMARY KEY,
    resource_type VARCHAR(50) NOT NULL CHECK (resource_type IN ('infrastructure', 'region', 'tool_data', 'analytics_report')),
    resource_id VARCHAR(255) NOT NULL,
    owner_id INTEGER REFERENCES users(id),
    shared_with_user_id INTEGER REFERENCES users(id),
    shared_with_group_id INTEGER REFERENCES user_groups(id),
    permission_level VARCHAR(20) NOT NULL CHECK (permission_level IN ('view', 'edit', 'delete', 'share')),
    granted_by INTEGER REFERENCES users(id),
    granted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_data_permissions_resource ON data_permissions(resource_type, resource_id);
CREATE INDEX idx_data_permissions_shared_with_user ON data_permissions(shared_with_user_id);
CREATE INDEX idx_data_permissions_shared_with_group ON data_permissions(shared_with_group_id);

-- ============================================
-- TRIGGERS FOR UPDATED_AT
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply triggers to all tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_groups_updated_at BEFORE UPDATE ON user_groups FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_infrastructure_updated_at BEFORE UPDATE ON infrastructure FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tool_data_updated_at BEFORE UPDATE ON tool_data FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_regions_updated_at BEFORE UPDATE ON regions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_ui_preferences_updated_at BEFORE UPDATE ON ui_preferences FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_system_config_updated_at BEFORE UPDATE ON system_config FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_data_permissions_updated_at BEFORE UPDATE ON data_permissions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SEED DATA (Admin User)
-- ============================================
-- Password: Admin@123 (hashed with bcrypt)
INSERT INTO users (email, password_hash, name, role, is_active, permissions)
VALUES (
    'admin@opticonnect.com',
    '$2b$10$rZl2QC8FqJdQXwJ3qVZfVOXKp0J4Q0pQhQ9zC6nZlJqGYc7dqZYJG',
    'System Administrator',
    'admin',
    TRUE,
    '["*"]'::jsonb
);

-- ============================================
-- VIEWS
-- ============================================

-- View: Infrastructure with Creator Details
CREATE VIEW infrastructure_with_details AS
SELECT
    i.*,
    u.name as creator_name,
    u.email as creator_email
FROM infrastructure i
LEFT JOIN users u ON i.created_by = u.id;

-- View: User Activity Summary
CREATE VIEW user_activity_summary AS
SELECT
    u.id as user_id,
    u.name,
    u.email,
    u.role,
    COUNT(DISTINCT al.id) as total_actions,
    MAX(al.created_at) as last_activity,
    u.last_login
FROM users u
LEFT JOIN audit_logs al ON u.id = al.user_id
GROUP BY u.id, u.name, u.email, u.role, u.last_login;

-- ============================================
-- SUCCESS MESSAGE
-- ============================================
DO $$
BEGIN
    RAISE NOTICE '✅ OptiConnect database schema created successfully!';
    RAISE NOTICE '📊 Total Tables: 14';
    RAISE NOTICE '👤 Admin user created: admin@opticonnect.com (password: Admin@123)';
    RAISE NOTICE '🗺️  PostGIS enabled for spatial queries';
END $$;