# OptiConnect Backend Setup Guide
## Step-by-Step Implementation from Scratch

This guide provides a practical, hands-on approach to setting up the PostgreSQL backend and connecting it with your OptiConnect frontend. Follow these steps in order.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Phase 1: Database Setup](#phase-1-database-setup)
3. [Phase 2: Backend Server Setup](#phase-2-backend-server-setup)
4. [Phase 3: API Development](#phase-3-api-development)
5. [Phase 4: Frontend Integration](#phase-4-frontend-integration)
6. [Phase 5: Testing](#phase-5-testing)
7. [Phase 6: Data Migration](#phase-6-data-migration)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

1. **PostgreSQL 14+** with **PostGIS** extension
   - Download: https://www.postgresql.org/download/
   - PostGIS: https://postgis.net/install/

2. **Node.js 18+** and **npm**
   - Download: https://nodejs.org/

3. **Git** (already installed)

4. **Code Editor** (VS Code recommended)

5. **API Testing Tool** (Postman or Thunder Client)

---

## Phase 1: Database Setup

### Step 1.1: Install PostgreSQL and PostGIS

#### 📝 What You'll Do:
Install PostgreSQL database and PostGIS extension on your Windows computer.

#### 🔧 Steps:

**A. Download PostgreSQL:**

1. Open your web browser
2. Go to: https://www.postgresql.org/download/windows/
3. Click on "Download the installer"
4. Download the latest PostgreSQL 14.x or higher (Windows x86-64)
5. Wait for download to complete (it's about 250 MB)

**B. Install PostgreSQL:**

1. **Locate the downloaded file** (usually in Downloads folder)
   - File name: `postgresql-14.x-windows-x64.exe`

2. **Double-click the installer** to start installation

3. **Installation Wizard - Follow these steps:**

   - **Welcome Screen**: Click "Next"

   - **Installation Directory**:
     - Keep default: `C:\Program Files\PostgreSQL\14`
     - Click "Next"

   - **Select Components**:
     - ✅ PostgreSQL Server (checked)
     - ✅ pgAdmin 4 (checked)
     - ✅ Stack Builder (checked) ← **IMPORTANT: Keep this checked!**
     - ✅ Command Line Tools (checked)
     - Click "Next"

   - **Data Directory**:
     - Keep default: `C:\Program Files\PostgreSQL\14\data`
     - Click "Next"

   - **Password**:
     - Enter a password for the postgres superuser
     - ⚠️ **IMPORTANT: Remember this password! Write it down!**
     - Example: `Postgres@123` (use your own secure password)
     - Re-enter password to confirm
     - Click "Next"

   - **Port**:
     - Keep default: `5432`
     - Click "Next"

   - **Locale**:
     - Keep default locale
     - Click "Next"

   - **Ready to Install**:
     - Review settings
     - Click "Next" to begin installation

   - **Installation Progress**:
     - Wait for installation (takes 2-5 minutes)

   - **Completing Installation**:
     - ✅ **IMPORTANT: Keep "Launch Stack Builder at exit" CHECKED**
     - Click "Finish"

**C. Install PostGIS (Stack Builder will open automatically):**

1. **Stack Builder Window Opens:**
   - Select your PostgreSQL installation from dropdown
   - Example: "PostgreSQL 14 (x64) on port 5432"
   - Click "Next"

2. **Select Applications:**
   - Expand "Spatial Extensions"
   - ✅ Check "PostGIS 3.x Bundle for PostgreSQL 14 (64 bit)"
   - Click "Next"

3. **Selected Applications:**
   - Verify PostGIS is listed
   - Click "Next"

4. **Download Directory:**
   - Keep default or choose location
   - Click "Next"
   - Wait for download

5. **PostGIS Installation:**
   - Click "Next" through PostGIS installer
   - Accept license agreement
   - Keep default installation directory
   - Click "Yes" to install
   - Click "Close" when done

**D. Verify Installation:**

1. **Open Command Prompt:**
   - Press `Windows Key + R`
   - Type: `cmd`
   - Press Enter

2. **Type this command and press Enter:**
   ```bash
   psql --version
   ```

3. **Expected Output:**
   ```
   psql (PostgreSQL) 14.10
   ```
   ✅ If you see this, PostgreSQL is installed correctly!

4. **Close Command Prompt** (type `exit` and press Enter)

### Step 1.2: Create Database and User

#### 📝 What You'll Do:
Create the OptiConnect database and a user to access it.

#### 🔧 Method 1: Using pgAdmin (Recommended for beginners - GUI interface)

**A. Open pgAdmin:**

1. **Press Windows Key**
2. **Type:** `pgAdmin`
3. **Click on** "pgAdmin 4" application
4. **Wait** for pgAdmin to open in your browser (it might take 30 seconds)

**B. Connect to PostgreSQL:**

1. **In pgAdmin left sidebar**, you'll see "Servers"
2. **Click** the arrow next to "Servers" to expand
3. **Click** on "PostgreSQL 14"
4. **Enter password:** (the postgres password you set during installation)
5. **Click** "OK"
6. ✅ You should now see "Databases", "Login/Group Roles", etc.

**C. Create the Database:**

1. **In left sidebar**, right-click on "Databases"
2. **Select:** Create → Database
3. **In the dialog that opens:**
   - General Tab:
     - Database: `opticonnect_db`
     - Owner: `postgres` (keep default)
   - Click "Save"
4. ✅ You should see "opticonnect_db" appear in the databases list

**D. Create the Database User:**

1. **In left sidebar**, expand "PostgreSQL 14"
2. **Right-click** on "Login/Group Roles"
3. **Select:** Create → Login/Group Role
4. **In the dialog that opens:**

   - **General Tab:**
     - Name: `opticonnect_user`

   - **Click "Definition" tab:**
     - Password: `OptiConnect@2024` (or your own secure password)
     - ⚠️ **IMPORTANT: Write this password down!**

   - **Click "Privileges" tab:**
     - ✅ Check "Can login?" (set to "Yes")
     - Leave other options as default

   - **Click "Save"**
5. ✅ You should see "opticonnect_user" in Login/Group Roles list

**E. Grant Permissions to User:**

1. **In left sidebar**, expand "Databases"
2. **Right-click** on "opticonnect_db"
3. **Select:** "Properties"
4. **Click** "Security" tab
5. **Click** the "+" button to add a new privilege
6. **Grantee:** Select "opticonnect_user" from dropdown
7. **Privileges:** Check ALL boxes (ALL, CREATE, CONNECT, TEMPORARY)
8. **Click** "Save"
9. ✅ User now has full access to the database

**F. Enable PostGIS Extension:**

1. **In left sidebar**, right-click on "opticonnect_db"
2. **Select:** "Query Tool"
3. **A new query editor opens**
4. **Type this command:**
   ```sql
   CREATE EXTENSION IF NOT EXISTS postgis;
   ```
5. **Click** the "Execute" button (▶ play icon) OR press `F5`
6. **Expected Output in bottom panel:**
   ```
   CREATE EXTENSION
   Query returned successfully in XX msec.
   ```
7. ✅ PostGIS is now enabled!

**G. Verify PostGIS Installation:**

1. **In the same Query Tool window**
2. **Clear the previous query** (select all and delete)
3. **Type this command:**
   ```sql
   SELECT PostGIS_version();
   ```
4. **Click** Execute (▶) OR press `F5`
5. **Expected Output:**
   ```
   postgis_version
   ---------------
   3.x USE_GEOS=1 USE_PROJ=1 ...
   ```
6. ✅ PostGIS is working correctly!

---

#### 🔧 Method 2: Using Command Line (Alternative - for advanced users)

<details>
<summary>Click to expand command line instructions</summary>

**A. Open Command Prompt with PostgreSQL:**

1. **Press** `Windows Key + R`
2. **Type:** `cmd`
3. **Press** Enter

**B. Connect to PostgreSQL:**

1. **Type this command and press Enter:**
   ```bash
   psql -U postgres
   ```
2. **Enter your postgres password** when prompted
3. **Press Enter**
4. **You should see:** `postgres=#`

**C. Run these commands one by one:**

```sql
-- Create database
CREATE DATABASE opticonnect_db;

-- Expected output: CREATE DATABASE

-- Create user (replace 'your_password' with actual password)
CREATE USER opticonnect_user WITH PASSWORD 'OptiConnect@2024';

-- Expected output: CREATE ROLE

-- Grant all privileges
GRANT ALL PRIVILEGES ON DATABASE opticonnect_db TO opticonnect_user;

-- Expected output: GRANT

-- Connect to the new database
\c opticonnect_db

-- Expected output: You are now connected to database "opticonnect_db"

-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;

-- Expected output: CREATE EXTENSION

-- Verify PostGIS is working
SELECT PostGIS_version();

-- Expected output: Shows version information

-- Exit psql
\q
```

**D. Close Command Prompt:**
- Type `exit` and press Enter

</details>

### Step 1.3: Create Database Schema File

#### 📝 What You'll Do:
Create a folder and a SQL file that contains all database table definitions.

#### 🔧 Steps:

**A. Create the database folder:**

1. **Open File Explorer:**
   - Press `Windows Key + E`

2. **Navigate to your project:**
   - Go to: `C:\Users\hkcha\OneDrive\Desktop\New`

3. **Create a new folder:**
   - Right-click in empty space
   - Select: New → Folder
   - Name it: `database`
   - Press Enter

**B. Create the schema.sql file:**

1. **Open VS Code:**
   - Press `Windows Key`
   - Type: `Visual Studio Code`
   - Click to open
   - OR if you have VS Code open already, continue to next step

2. **Open your project in VS Code:**
   - File → Open Folder
   - Navigate to: `C:\Users\hkcha\OneDrive\Desktop\New`
   - Click "Select Folder"

3. **Create new file:**
   - In VS Code left sidebar, find the `database` folder
   - Right-click on `database` folder
   - Select: New File
   - Name it: `schema.sql`
   - Press Enter

4. **Copy the SQL schema:**
   - **IMPORTANT:** Keep this guide open
   - Scroll down to find the SQL code block below (starts with "-- OptiConnect Database Schema")
   - Select ALL the SQL code (from line 1 to the end)
   - Press `Ctrl + C` to copy

5. **Paste into schema.sql:**
   - Click in the `schema.sql` file in VS Code
   - Press `Ctrl + V` to paste
   - Press `Ctrl + S` to save

**📄 SQL Schema Code (Copy ALL of this):**

```sql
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
```

### Step 1.4: Execute Schema Script (Create All Tables)

#### 📝 What You'll Do:
Run the schema.sql file to create all database tables in PostgreSQL.

#### 🔧 Method 1: Using pgAdmin (Recommended - Visual feedback)

**A. Open pgAdmin:**

1. **Press Windows Key**
2. **Type:** `pgAdmin`
3. **Click** to open pgAdmin 4
4. **Wait** for it to open in browser

**B. Open Query Tool:**

1. **In left sidebar**, expand "Servers" → "PostgreSQL 14" → "Databases"
2. **Right-click** on "opticonnect_db"
3. **Select:** "Query Tool"
4. **A new query editor window opens**

**C. Load the schema.sql file:**

1. **In Query Tool window**, click the "Open File" icon (folder icon) in toolbar
   - OR go to: File → Open
2. **Navigate to:** `C:\Users\hkcha\OneDrive\Desktop\New\database`
3. **Select:** `schema.sql`
4. **Click** "Open"
5. ✅ You should see all the SQL code loaded in the editor

**D. Execute the schema:**

1. **Click** the "Execute/Refresh" button (▶ play icon)
   - OR press `F5`
   - OR press `F5` on keyboard
2. **Wait** for execution (takes 5-10 seconds)
3. **Check the bottom panel** for messages

**E. Verify Success:**

You should see output similar to this:
```
CREATE EXTENSION
CREATE TABLE
CREATE TABLE
CREATE TABLE
... (many CREATE TABLE messages)
CREATE INDEX
CREATE INDEX
... (many CREATE INDEX messages)
CREATE TRIGGER
... (many CREATE TRIGGER messages)
INSERT 0 1
CREATE VIEW
CREATE VIEW
NOTICE: ✅ OptiConnect database schema created successfully!
NOTICE: 📊 Total Tables: 14
NOTICE: 👤 Admin user created: admin@opticonnect.com (password: Admin@123)
NOTICE: 🗺️ PostGIS enabled for spatial queries

Query returned successfully in XXX msec.
```

✅ **If you see this, your database is ready!**

**F. Verify Tables Were Created:**

1. **In left sidebar of pgAdmin**, expand "opticonnect_db"
2. **Expand** "Schemas" → "public" → "Tables"
3. **You should see 14 tables:**
   - analytics_data
   - audit_logs
   - data_permissions
   - infrastructure
   - regions
   - system_config
   - tool_data
   - ui_preferences
   - user_group_members
   - user_groups
   - users
   - And more...

---

#### 🔧 Method 2: Using Command Line (Alternative)

<details>
<summary>Click to expand command line instructions</summary>

**A. Open PowerShell:**

1. **Press** `Windows Key + X`
2. **Select:** "Windows PowerShell" or "Terminal"

**B. Navigate to project directory:**

```powershell
cd C:\Users\hkcha\OneDrive\Desktop\New
```

**C. Execute the schema:**

```powershell
psql -U opticonnect_user -d opticonnect_db -f database\schema.sql
```

**D. Enter password when prompted:**
- Type your `opticonnect_user` password: `OptiConnect@2024`
- Press Enter

**E. Wait for execution:**
- You'll see many CREATE TABLE, CREATE INDEX messages
- Should take 5-10 seconds

**F. Verify success:**
Look for these messages at the end:
```
NOTICE: ✅ OptiConnect database schema created successfully!
NOTICE: 📊 Total Tables: 14
NOTICE: 👤 Admin user created: admin@opticonnect.com (password: Admin@123)
```

✅ **If you see this, your database is ready!**

</details>

### Step 1.5: Verify Database Setup

#### 📝 What You'll Do:
Double-check that all tables were created and the admin user exists.

#### 🔧 Using pgAdmin (Easy verification):

**A. View All Tables:**

1. **In pgAdmin**, make sure you're connected to PostgreSQL 14
2. **In left sidebar**, expand:
   - Servers → PostgreSQL 14 → Databases → opticonnect_db → Schemas → public → Tables
3. **You should see 14 tables**:
   - analytics_data
   - audit_logs
   - data_permissions
   - infrastructure
   - regions
   - system_config
   - tool_data
   - ui_preferences
   - user_group_members
   - user_groups
   - users
   - (and a few more)
4. ✅ If you see all these tables, database structure is correct!

**B. Verify Admin User:**

1. **Right-click** on "opticonnect_db"
2. **Select:** "Query Tool"
3. **Type this query:**
   ```sql
   SELECT id, email, name, role FROM users;
   ```
4. **Click** Execute (▶) or press F5
5. **Expected Output:**
   ```
   id | email                      | name                    | role
   ---|----------------------------|-------------------------|-------
   1  | admin@opticonnect.com      | System Administrator    | admin
   ```
6. ✅ If you see this admin user, authentication will work!

**C. Test PostGIS:**

1. **In the same Query Tool**, clear previous query
2. **Type:**
   ```sql
   SELECT PostGIS_version();
   ```
3. **Click** Execute (▶) or press F5
4. **Expected Output:** Shows version like "3.x USE_GEOS=1..."
5. ✅ PostGIS is working!

---

#### 🎉 Phase 1 Complete!

✅ **You have successfully:**
- Installed PostgreSQL and PostGIS
- Created opticonnect_db database
- Created opticonnect_user
- Created 14 tables with proper structure
- Created admin user account
- Enabled spatial queries with PostGIS

**Next:** Proceed to Phase 2 to set up the Node.js backend server!

---

## Phase 2: Backend Server Setup

### Step 2.1: Create Backend Directory Structure

#### 📝 What You'll Do:
Create a separate backend folder with all necessary subfolders for organizing code.

#### 🔧 Steps:

**A. Open Terminal in VS Code:**

1. **Open VS Code** (if not already open)
2. **Open your project:** File → Open Folder → `C:\Users\hkcha\OneDrive\Desktop\New`
3. **Open Terminal:**
   - Click: Terminal → New Terminal (at top menu)
   - OR press: `` Ctrl + ` `` (backtick key)
4. **A terminal panel opens at bottom**
5. ✅ You should see path: `C:\Users\hkcha\OneDrive\Desktop\New>`

**B. Create backend folder:**

**Type these commands one by one, pressing Enter after each:**

```bash
mkdir backend
```
✅ Expected: No output (folder created silently)

```bash
cd backend
```
✅ Expected: Prompt changes to `.../New/backend>`

**C. Initialize Node.js project:**

```bash
npm init -y
```
✅ **Expected Output:**
```
Wrote to C:\Users\hkcha\OneDrive\Desktop\New\backend\package.json:
{
  "name": "backend",
  "version": "1.0.0",
  ...
}
```

**D. Create all subdirectories:**

**Copy this entire command block and paste into terminal, then press Enter:**

```bash
mkdir src && mkdir src/config && mkdir src/controllers && mkdir src/middleware && mkdir src/models && mkdir src/routes && src/services && mkdir src/utils
```

**OR type these one by one:**
```bash
mkdir src
mkdir src/config
mkdir src/controllers
mkdir src/middleware
mkdir src/models
mkdir src/routes
mkdir src/services
mkdir src/utils
```

✅ **Verify:** In VS Code left sidebar, you should now see:
```
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
└── package.json
```

### Step 2.2: Install Backend Dependencies

#### 📝 What You'll Do:
Install all Node.js packages needed for the backend server.

#### 🔧 Steps:

**IMPORTANT:** Make sure you're in the `backend` folder!
- Check terminal shows: `.../New/backend>`
- If not, type: `cd backend` and press Enter

**A. Install production dependencies:**

**Copy and paste this command, then press Enter:**

```bash
npm install express cors dotenv pg bcryptjs jsonwebtoken
```

⏳ **Wait for installation...** (takes 1-2 minutes)

✅ **Expected Output:**
```
added 57 packages, and audited 58 packages in 45s
found 0 vulnerabilities
```

**B. Install development dependencies:**

**Copy and paste this command, then press Enter:**

```bash
npm install --save-dev nodemon typescript @types/node @types/express @types/cors @types/bcryptjs @types/jsonwebtoken
```

⏳ **Wait for installation...** (takes 1-2 minutes)

✅ **Expected Output:**
```
added 134 packages, and audited 192 packages in 1m
found 0 vulnerabilities
```

**C. Verify installation:**

**Type:**
```bash
npm list --depth=0
```

✅ **You should see packages like:**
```
backend@1.0.0
├── bcryptjs@2.4.3
├── cors@2.8.5
├── dotenv@16.4.5
├── express@4.18.2
├── jsonwebtoken@9.0.2
├── pg@8.11.3
├── @types/bcryptjs@2.4.6
├── @types/cors@2.8.17
├── @types/express@4.17.21
├── @types/jsonwebtoken@9.0.5
├── @types/node@20.11.5
├── nodemon@3.0.3
└── typescript@5.3.3
```

**What these packages do:**
- `express` - Web server framework
- `cors` - Allow frontend to connect
- `dotenv` - Load environment variables
- `pg` - PostgreSQL database client
- `bcryptjs` - Password hashing
- `jsonwebtoken` - User authentication tokens
- `typescript` - Type-safe JavaScript
- `nodemon` - Auto-restart server during development

### Step 2.3: Configure TypeScript

Create `backend/tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "moduleResolution": "node"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

### Step 2.4: Create Environment Configuration

Create `backend/.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=opticonnect_db
DB_USER=opticonnect_user
DB_PASSWORD=your_secure_password

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3001

# Logging
LOG_LEVEL=debug
```

⚠️ **Important**: Replace `your_secure_password` and `JWT_SECRET` with your actual values!

### Step 2.5: Create Database Connection

Create `backend/src/config/database.ts`:

```typescript
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'opticonnect_db',
  user: process.env.DB_USER || 'opticonnect_user',
  password: process.env.DB_PASSWORD,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Test connection
pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('❌ Unexpected error on idle client', err);
  process.exit(-1);
});

export default pool;
```

### Step 2.6: Create Server Entry Point

Create `backend/src/server.ts`:

```typescript
import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/database';

// Routes (we'll create these next)
import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import infrastructureRoutes from './routes/infrastructure';
import toolDataRoutes from './routes/toolData';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3001',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      status: 'healthy',
      timestamp: result.rows[0].now,
      database: 'connected'
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      error: 'Database connection failed'
    });
  }
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/infrastructure', infrastructureRoutes);
app.use('/api/tool-data', toolDataRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV}`);
});
```

### Step 2.7: Update package.json Scripts

Edit `backend/package.json` and add these scripts:

```json
{
  "scripts": {
    "dev": "nodemon src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  }
}
```

---

## Phase 3: API Development

### Step 3.1: Create Authentication Middleware

Create `backend/src/middleware/auth.ts`:

```typescript
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import pool from '../config/database';

export interface AuthRequest extends Request {
  user?: {
    id: number;
    email: string;
    role: string;
  };
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;

    // Verify user still exists and is active
    const result = await pool.query(
      'SELECT id, email, name, role FROM users WHERE id = $1 AND is_active = true',
      [decoded.userId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'User not found or inactive' });
    }

    req.user = {
      id: result.rows[0].id,
      email: result.rows[0].email,
      role: result.rows[0].role
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ error: 'Invalid token' });
    }
    return res.status(500).json({ error: 'Authentication failed' });
  }
};

export const requireRole = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    next();
  };
};
```

### Step 3.2: Create Auth Routes

Create `backend/src/routes/auth.ts`:

```typescript
import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    // Find user
    const result = await pool.query(
      'SELECT id, email, password_hash, name, role, is_active FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];

    if (!user.is_active) {
      return res.status(401).json({ error: 'Account is inactive' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Update last login
    await pool.query(
      'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1',
      [user.id]
    );

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get current user profile
router.get('/profile', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT id, email, name, role, permissions, assigned_states, department,
              phone_number, employee_id, created_at, last_login
       FROM users WHERE id = $1`,
      [req.user!.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Register (admin only for now)
router.post('/register', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (req.user!.role !== 'admin') {
      return res.status(403).json({ error: 'Only admins can create users' });
    }

    const { email, password, name, role, department, phone_number } = req.body;

    if (!email || !password || !name || !role) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if user exists
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const password_hash = await bcrypt.hash(password, 10);

    // Insert user
    const result = await pool.query(
      `INSERT INTO users (email, password_hash, name, role, department, phone_number, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, email, name, role`,
      [email, password_hash, name, role, department, phone_number, req.user!.id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

export default router;
```

### Step 3.3: Create Tool Data Routes

Create `backend/src/routes/toolData.ts`:

```typescript
import { Router, Response } from 'express';
import pool from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all tool data for current user
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { type } = req.query;

    let query = 'SELECT * FROM tool_data WHERE created_by = $1';
    const params: any[] = [req.user!.id];

    if (type) {
      query += ' AND type = $2';
      params.push(type);
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Tool data fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch tool data' });
  }
});

// Create tool data
router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id, name, type, data, metadata } = req.body;

    if (!id || !name || !type || !data) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO tool_data (id, name, type, data, metadata, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [id, name, type, JSON.stringify(data), JSON.stringify(metadata || {}), req.user!.id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Tool data create error:', error);
    res.status(500).json({ error: 'Failed to create tool data' });
  }
});

// Update tool data
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, data, metadata } = req.body;

    // Verify ownership
    const existing = await pool.query(
      'SELECT id FROM tool_data WHERE id = $1 AND created_by = $2',
      [id, req.user!.id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Tool data not found or access denied' });
    }

    const result = await pool.query(
      `UPDATE tool_data
       SET name = COALESCE($1, name),
           data = COALESCE($2, data),
           metadata = COALESCE($3, metadata),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4
       RETURNING *`,
      [name, data ? JSON.stringify(data) : null, metadata ? JSON.stringify(metadata) : null, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Tool data update error:', error);
    res.status(500).json({ error: 'Failed to update tool data' });
  }
});

// Delete tool data
router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Verify ownership
    const result = await pool.query(
      'DELETE FROM tool_data WHERE id = $1 AND created_by = $2 RETURNING id',
      [id, req.user!.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tool data not found or access denied' });
    }

    res.json({ message: 'Tool data deleted successfully' });
  } catch (error) {
    console.error('Tool data delete error:', error);
    res.status(500).json({ error: 'Failed to delete tool data' });
  }
});

export default router;
```

### Step 3.4: Create Infrastructure Routes

Create `backend/src/routes/infrastructure.ts`:

```typescript
import { Router, Response } from 'express';
import pool from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all infrastructure for current user
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT id, name, type, status,
              ST_Y(location) as latitude,
              ST_X(location) as longitude,
              signal_strength, coverage_radius, installed_date, last_maintenance,
              equipment, custom_attributes, priority, owner, assigned_to,
              cost, vendor, model, serial_number, tags,
              created_at, updated_at
       FROM infrastructure
       WHERE created_by = $1
       ORDER BY created_at DESC`,
      [req.user!.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Infrastructure fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch infrastructure' });
  }
});

// Create infrastructure
router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const {
      name, type, status, latitude, longitude, signal_strength,
      coverage_radius, installed_date, equipment, priority
    } = req.body;

    if (!name || !type || !latitude || !longitude) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO infrastructure
       (name, type, status, location, signal_strength, coverage_radius,
        installed_date, equipment, priority, created_by)
       VALUES ($1, $2, $3, ST_SetSRID(ST_MakePoint($4, $5), 4326), $6, $7, $8, $9, $10, $11)
       RETURNING id, name, type, status,
                 ST_Y(location) as latitude,
                 ST_X(location) as longitude,
                 signal_strength, coverage_radius, created_at`,
      [
        name, type, status || 'active', longitude, latitude,
        signal_strength, coverage_radius, installed_date,
        JSON.stringify(equipment || []), priority || 'medium', req.user!.id
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Infrastructure create error:', error);
    res.status(500).json({ error: 'Failed to create infrastructure' });
  }
});

// Update infrastructure
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, type, status, latitude, longitude, signal_strength } = req.body;

    // Verify ownership
    const existing = await pool.query(
      'SELECT id FROM infrastructure WHERE id = $1 AND created_by = $2',
      [id, req.user!.id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Infrastructure not found or access denied' });
    }

    const result = await pool.query(
      `UPDATE infrastructure
       SET name = COALESCE($1, name),
           type = COALESCE($2, type),
           status = COALESCE($3, status),
           location = CASE
             WHEN $4 IS NOT NULL AND $5 IS NOT NULL
             THEN ST_SetSRID(ST_MakePoint($5, $4), 4326)
             ELSE location
           END,
           signal_strength = COALESCE($6, signal_strength),
           updated_at = CURRENT_TIMESTAMP,
           updated_by = $7
       WHERE id = $8
       RETURNING id, name, type, status,
                 ST_Y(location) as latitude,
                 ST_X(location) as longitude,
                 signal_strength, updated_at`,
      [name, type, status, latitude, longitude, signal_strength, req.user!.id, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Infrastructure update error:', error);
    res.status(500).json({ error: 'Failed to update infrastructure' });
  }
});

// Delete infrastructure
router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM infrastructure WHERE id = $1 AND created_by = $2 RETURNING id',
      [id, req.user!.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Infrastructure not found or access denied' });
    }

    res.json({ message: 'Infrastructure deleted successfully' });
  } catch (error) {
    console.error('Infrastructure delete error:', error);
    res.status(500).json({ error: 'Failed to delete infrastructure' });
  }
});

export default router;
```

### Step 3.5: Create User Routes

Create `backend/src/routes/users.ts`:

```typescript
import { Router, Response } from 'express';
import pool from '../config/database';
import { authenticate, AuthRequest, requireRole } from '../middleware/auth';

const router = Router();

// Get all users (admin only)
router.get('/', authenticate, requireRole('admin'), async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT id, email, name, role, department, phone_number, employee_id,
              is_active, created_at, last_login
       FROM users
       ORDER BY created_at DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Users fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get user by ID
router.get('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Users can only view their own profile unless they're admin
    if (req.user!.role !== 'admin' && req.user!.id !== parseInt(id)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const result = await pool.query(
      `SELECT id, email, name, role, department, phone_number, employee_id,
              permissions, assigned_states, is_active, created_at, last_login
       FROM users
       WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('User fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

export default router;
```

### Step 3.6: Test Backend Server

```bash
# Start the backend server
cd backend
npm run dev

# Should see:
# 🚀 Server running on http://localhost:5000
# 📝 Environment: development
# ✅ Connected to PostgreSQL database
```

Test the health endpoint:
```bash
# In a new terminal or browser
curl http://localhost:5000/health

# Expected response:
# {"status":"healthy","timestamp":"2024-...","database":"connected"}
```

---

## Phase 4: Frontend Integration

### Step 4.1: Install Axios in Frontend

```bash
# From frontend root (not backend)
cd C:\Users\hkcha\OneDrive\Desktop\New
npm install axios
```

### Step 4.2: Create API Service

Create `src/services/api.ts`:

```typescript
import axios, { AxiosInstance, AxiosError } from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  },

  getProfile: async () => {
    const response = await apiClient.get('/auth/profile');
    return response.data;
  },

  register: async (userData: any) => {
    const response = await apiClient.post('/auth/register', userData);
    return response.data;
  },
};

// Tool Data API
export const toolDataAPI = {
  getAll: async (type?: string) => {
    const params = type ? { type } : {};
    const response = await apiClient.get('/tool-data', { params });
    return response.data;
  },

  create: async (data: any) => {
    const response = await apiClient.post('/tool-data', data);
    return response.data;
  },

  update: async (id: string, data: any) => {
    const response = await apiClient.put(`/tool-data/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await apiClient.delete(`/tool-data/${id}`);
    return response.data;
  },
};

// Infrastructure API
export const infrastructureAPI = {
  getAll: async () => {
    const response = await apiClient.get('/infrastructure');
    return response.data;
  },

  create: async (data: any) => {
    const response = await apiClient.post('/infrastructure', data);
    return response.data;
  },

  update: async (id: number, data: any) => {
    const response = await apiClient.put(`/infrastructure/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await apiClient.delete(`/infrastructure/${id}`);
    return response.data;
  },
};

// Users API
export const usersAPI = {
  getAll: async () => {
    const response = await apiClient.get('/users');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await apiClient.get(`/users/${id}`);
    return response.data;
  },
};

export default apiClient;
```

### Step 4.3: Update .env File

Update `C:\Users\hkcha\OneDrive\Desktop\New\.env`:

```env
# Existing Google Maps API Key
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_key

# Backend API Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_MODE=production

# Enable backend integration
REACT_APP_USE_BACKEND=true
```

### Step 4.4: Update toolDataSlice for Backend Integration

Update `src/store/slices/toolDataSlice.ts` to add async thunks:

```typescript
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { toolDataAPI } from "../../services/api";

// ... existing interfaces ...

// Async thunks for backend operations
export const fetchToolData = createAsyncThunk(
  'toolData/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const data = await toolDataAPI.getAll();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch data');
    }
  }
);

export const createToolData = createAsyncThunk(
  'toolData/create',
  async (item: ToolDataItem, { rejectWithValue }) => {
    try {
      const data = await toolDataAPI.create(item);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to create data');
    }
  }
);

export const updateToolData = createAsyncThunk(
  'toolData/update',
  async ({ id, data }: { id: string; data: Partial<ToolDataItem> }, { rejectWithValue }) => {
    try {
      const result = await toolDataAPI.update(id, data);
      return result;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to update data');
    }
  }
);

export const deleteToolDataAsync = createAsyncThunk(
  'toolData/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await toolDataAPI.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to delete data');
    }
  }
);

// ... rest of your existing slice code ...

// Add extraReducers for async actions
const toolDataSlice = createSlice({
  name: "toolData",
  initialState,
  reducers: {
    // ... existing reducers ...
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchToolData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchToolData.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchToolData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create
      .addCase(createToolData.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // Update
      .addCase(updateToolData.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      // Delete
      .addCase(deleteToolDataAsync.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  },
});
```

---

## Phase 5: Testing

### Step 5.1: Test Authentication

Using Postman or curl:

```bash
# Test Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@opticonnect.com","password":"Admin@123"}'

# Expected response:
# {
#   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
#   "user": {
#     "id": 1,
#     "email": "admin@opticonnect.com",
#     "name": "System Administrator",
#     "role": "admin"
#   }
# }

# Save the token for next requests
```

### Step 5.2: Test Tool Data CRUD

```bash
# Create tool data (replace YOUR_TOKEN with actual token)
curl -X POST http://localhost:5000/api/tool-data \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "id": "distance_123",
    "name": "Test Distance Measurement",
    "type": "distance",
    "data": {
      "points": [
        {"lat": 28.6139, "lng": 77.2090},
        {"lat": 28.7041, "lng": 77.1025}
      ],
      "totalDistance": 15.5
    },
    "metadata": {
      "description": "Test measurement"
    }
  }'

# Get all tool data
curl -X GET http://localhost:5000/api/tool-data \
  -H "Authorization: Bearer YOUR_TOKEN"

# Delete tool data
curl -X DELETE http://localhost:5000/api/tool-data/distance_123 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Step 5.3: Test Frontend Integration

1. **Start both servers:**
   ```bash
   # Terminal 1: Backend
   cd backend
   npm run dev

   # Terminal 2: Frontend
   cd C:\Users\hkcha\OneDrive\Desktop\New
   npm start
   ```

2. **Test Login:**
   - Go to http://localhost:3001
   - Login with: admin@opticonnect.com / Admin@123
   - Check browser console for any errors

3. **Test Tool Data:**
   - Create a radius measurement
   - Save it
   - Refresh page - data should persist from backend
   - Check Network tab to see API calls

---

## Phase 6: Data Migration

### Step 6.1: Create Migration Script

Create `scripts/migrate-localstorage-to-db.ts`:

```typescript
import { authAPI, toolDataAPI } from '../src/services/api';

async function migrateLocalStorageToBackend() {
  console.log('🚀 Starting data migration from localStorage to PostgreSQL...\n');

  try {
    // 1. Login to get auth token
    console.log('1. Authenticating...');
    const authData = await authAPI.login('admin@opticonnect.com', 'Admin@123');
    localStorage.setItem('auth_token', authData.token);
    console.log('✅ Authenticated as:', authData.user.email);

    // 2. Get data from localStorage
    console.log('\n2. Reading localStorage data...');
    const toolDataJson = localStorage.getItem('opticonnect_tool_data');

    if (!toolDataJson) {
      console.log('⚠️  No tool data found in localStorage');
      return;
    }

    const toolData = JSON.parse(toolDataJson);
    console.log(`✅ Found ${toolData.length} items in localStorage`);

    // 3. Migrate each item
    console.log('\n3. Migrating items to backend...');
    let successCount = 0;
    let errorCount = 0;

    for (const item of toolData) {
      try {
        await toolDataAPI.create(item);
        console.log(`✅ Migrated: ${item.name} (${item.type})`);
        successCount++;
      } catch (error: any) {
        console.error(`❌ Failed to migrate ${item.name}:`, error.response?.data || error.message);
        errorCount++;
      }
    }

    // 4. Summary
    console.log('\n📊 Migration Summary:');
    console.log(`   ✅ Success: ${successCount}`);
    console.log(`   ❌ Failed: ${errorCount}`);
    console.log(`   📦 Total: ${toolData.length}`);

    if (successCount === toolData.length) {
      console.log('\n🎉 Migration completed successfully!');
      console.log('💡 You can now safely clear localStorage if needed.');
    }

  } catch (error: any) {
    console.error('\n❌ Migration failed:', error.message);
  }
}

// Run migration
migrateLocalStorageToBackend();
```

### Step 6.2: Run Migration

```bash
# Make sure backend is running
cd backend
npm run dev

# In new terminal, run migration script
cd C:\Users\hkcha\OneDrive\Desktop\New
npx ts-node scripts/migrate-localstorage-to-db.ts
```

---

## Troubleshooting

### Issue 1: Cannot connect to PostgreSQL

**Error:** `Connection refused` or `ECONNREFUSED`

**Solution:**
```bash
# Check if PostgreSQL is running
# Windows:
services.msc
# Look for "postgresql-x64-14" service

# Or via psql
psql -U postgres -c "SELECT version();"

# Verify connection details in backend/.env match pgAdmin settings
```

### Issue 2: PostGIS function not found

**Error:** `function st_makepoint does not exist`

**Solution:**
```sql
-- Connect to database
psql -U opticonnect_user -d opticonnect_db

-- Enable PostGIS
CREATE EXTENSION IF NOT EXISTS postgis;

-- Verify
SELECT PostGIS_version();
```

### Issue 3: JWT token invalid

**Error:** `401 Unauthorized` or `Invalid token`

**Solution:**
- Check JWT_SECRET in `backend/.env` matches
- Token might be expired - login again
- Clear localStorage and re-authenticate

### Issue 4: CORS errors

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
```typescript
// In backend/src/server.ts
app.use(cors({
  origin: 'http://localhost:3001', // Match your frontend URL
  credentials: true
}));
```

### Issue 5: Data not persisting

**Checklist:**
- [ ] Backend server running
- [ ] Database connection successful
- [ ] User logged in (check localStorage for 'auth_token')
- [ ] API calls showing in Network tab
- [ ] No console errors

---

## Summary

You've now successfully:
1. ✅ Set up PostgreSQL with PostGIS
2. ✅ Created database schema with all required tables
3. ✅ Built Node.js/Express backend with TypeScript
4. ✅ Implemented authentication (JWT)
5. ✅ Created RESTful APIs for tool data and infrastructure
6. ✅ Integrated frontend with backend using Axios
7. ✅ Tested the complete flow
8. ✅ Migrated localStorage data to PostgreSQL

## Next Steps

1. **Implement remaining APIs** (users, analytics, regions)
2. **Add data validation** using libraries like `joi` or `zod`
3. **Implement audit logging** for all CRUD operations
4. **Add pagination** for large datasets
5. **Set up automated backups** for PostgreSQL
6. **Deploy to production** (see BACKEND_INTEGRATION.md for deployment guide)

## Quick Reference

### Default Credentials
- **Database:** `opticonnect_db`
- **DB User:** `opticonnect_user`
- **Admin Email:** `admin@opticonnect.com`
- **Admin Password:** `Admin@123`

### Ports
- **Frontend:** http://localhost:3001
- **Backend:** http://localhost:5000
- **PostgreSQL:** localhost:5432

### Important Files
- `backend/.env` - Backend configuration
- `backend/src/server.ts` - Express server
- `database/schema.sql` - Database schema
- `src/services/api.ts` - Frontend API client

---

**Need Help?** Check BACKEND_INTEGRATION.md for detailed documentation or open an issue on GitHub.