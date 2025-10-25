# Docker Setup for OptiConnect (Easiest Way!)

This guide shows you how to set up PostgreSQL with PostGIS using Docker - **much easier than Windows installation!**

## 🎯 What You'll Achieve

By following this guide, you will:
- ✅ Install Docker Desktop on Windows
- ✅ Set up PostgreSQL 14 with PostGIS 3.3 in a container
- ✅ Automatically create database, user, and all tables
- ✅ Connect backend to the database
- ✅ Test everything works

**Time required:** 20-30 minutes (most of it is downloading)

---

## Part 1: Install Docker Desktop

### Step 1.1: Download Docker Desktop

#### 📝 What You'll Do:
Download and install Docker Desktop for Windows.

#### 🔧 Steps:

**A. Open your web browser:**

1. **Open Chrome, Edge, or Firefox**

2. **Go to Docker website:**
   - Type in address bar: `https://www.docker.com/products/docker-desktop/`
   - Press Enter

3. **On the Docker Desktop page:**
   - You'll see a big blue button: **"Download for Windows"**
   - Click it
   - File will start downloading: `Docker Desktop Installer.exe` (about 500 MB)
   - Wait for download to complete (check Downloads folder)

**B. Install Docker Desktop:**

1. **Locate the downloaded file:**
   - Open File Explorer (`Windows Key + E`)
   - Go to Downloads folder
   - Find: `Docker Desktop Installer.exe`

2. **Run the installer:**
   - **Double-click** `Docker Desktop Installer.exe`
   - If Windows asks "Do you want to allow this app to make changes?" → Click **"Yes"**

3. **Installation wizard opens:**

   - **Configuration Screen:**
     - ✅ Keep checked: "Use WSL 2 instead of Hyper-V (recommended)"
     - ✅ Keep checked: "Add shortcut to desktop"
     - Click **"OK"**

   - **Installation Progress:**
     - Wait for installation (takes 3-5 minutes)
     - You'll see: "Unpacking files...", "Installing..."

   - **Installation Successful:**
     - Click **"Close and restart"**
     - **⚠️ IMPORTANT: Your computer WILL restart!**
     - Save any open work before clicking

4. **After computer restarts:**
   - Docker Desktop should start automatically
   - You'll see Docker icon in system tray (bottom-right corner)
   - A welcome window may appear

5. **Docker Desktop Welcome:**
   - If "Docker Subscription Service Agreement" appears:
     - Click **"Accept"**
   - If asked to sign in:
     - Click **"Skip"** (you don't need an account for local use)
   - If tutorial starts:
     - Click **"Skip tutorial"**

**C. Verify Docker is Running:**

1. **Check Docker icon in system tray:**
   - Look at bottom-right of screen (next to clock)
   - Find Docker whale icon 🐋
   - It should be **static** (not animating)
   - If animating, wait 1-2 minutes for Docker to fully start

2. **Open PowerShell or Terminal:**
   - Press `Windows Key + X`
   - Click "Windows PowerShell" or "Terminal"

3. **Type this command and press Enter:**
   ```bash
   docker --version
   ```

4. **Expected Output:**
   ```
   Docker version 24.x.x, build xxxxx
   ```
   ✅ If you see this, Docker is installed correctly!

5. **Type this command and press Enter:**
   ```bash
   docker-compose --version
   ```

6. **Expected Output:**
   ```
   Docker Compose version v2.x.x
   ```
   ✅ If you see this, Docker Compose is ready!

7. **Close PowerShell** (type `exit` and press Enter)

---

## Part 2: Create Database Schema File

### Step 2.1: Create schema.sql File

#### 📝 What You'll Do:
Create a SQL file that will automatically set up all database tables when Docker starts.

#### 🔧 Steps:

**A. The `database` folder should already exist.**

**B. Create the schema.sql file:**

1. **Open VS Code:**
   - If not already open, press `Windows Key`
   - Type: `Visual Studio Code`
   - Click to open

2. **Open your project:**
   - Click: File → Open Folder
   - Navigate to: `C:\Users\hkcha\OneDrive\Desktop\New`
   - Click "Select Folder"

3. **Create the schema file:**
   - In VS Code left sidebar, find the `database` folder
   - **Right-click** on `database` folder
   - Select: **New File**
   - Name it: `schema.sql`
   - Press Enter

4. **I'll create the schema.sql file for you now with all the SQL code...**

---

## Part 3: Start PostgreSQL Database with Docker

### Step 3.1: Review Docker Configuration

#### 📝 What You'll Do:
Check the docker-compose.yml file that configures your database.

#### 🔧 Steps:

1. **In VS Code**, find and open: `docker-compose.yml` (in project root)

2. **You should see this configuration:**
   ```yaml
   version: '3.8'

   services:
     postgres:
       image: postgis/postgis:14-3.3
       container_name: opticonnect-postgres
       environment:
         POSTGRES_DB: opticonnect_db
         POSTGRES_USER: opticonnect_user
         POSTGRES_PASSWORD: OptiConnect@2025
       ports:
         - "5432:5432"
       volumes:
         - postgres_data:/var/lib/postgresql/data
         - ./database:/docker-entrypoint-initdb.d
   ```

3. **What this configuration does:**
   - Uses official PostgreSQL 14 with PostGIS 3.3 image
   - Creates database named: `opticonnect_db`
   - Creates user: `opticonnect_user` with password: `OptiConnect@2025`
   - Exposes port 5432 (PostgreSQL standard port)
   - Automatically runs any .sql files from `database/` folder on first startup
   - Stores data in a persistent volume (data survives container restarts)

### Step 3.2: Start PostgreSQL Container

#### 📝 What You'll Do:
Start the PostgreSQL database container using Docker Compose.

#### 🔧 Steps:

**A. Open Terminal in VS Code:**

1. **In VS Code**, click: Terminal → New Terminal (top menu)
   - OR press: `` Ctrl + ` `` (backtick key, usually above Tab)

2. **A terminal panel opens at the bottom**

3. **Verify you're in the project folder:**
   - The prompt should show: `C:\Users\hkcha\OneDrive\Desktop\New>`
   - If not, type: `cd C:\Users\hkcha\OneDrive\Desktop\New`
   - Press Enter

**B. Start Docker Container:**

1. **Make sure Docker Desktop is running:**
   - Check system tray for Docker whale icon 🐋
   - If not running, click Start menu → Docker Desktop

2. **Type this command in the terminal:**
   ```bash
   docker-compose up -d
   ```

3. **Press Enter**

4. **⏳ Wait for download and startup...**

   **First time only:**
   - Docker will download PostgreSQL image (~200 MB)
   - You'll see output like:
   ```
   [+] Pulling postgres
   [+] Pulling fs layer
   [+] Downloading [===>        ] 45.2MB/200MB
   ```
   - This takes 2-5 minutes depending on internet speed
   - Be patient!

5. **✅ Expected Final Output:**
   ```
   [+] Running 2/2
    ✔ Network new_default              Created    0.1s
    ✔ Container opticonnect-postgres   Started    0.5s
   ```

6. **If you see this, database is starting!** 🎉

**C. Wait for Database to Initialize:**

1. **View the database logs:**
   ```bash
   docker-compose logs -f postgres
   ```

2. **Press Enter**

3. **You'll see lots of log messages scrolling. Wait for these specific lines:**
   ```
   opticonnect-postgres | PostgreSQL init process complete; ready for start up.
   opticonnect-postgres | database system is ready to accept connections
   ```

4. **Also look for these SUCCESS messages:**
   ```
   NOTICE: ✅ OptiConnect database schema created successfully!
   NOTICE: 📊 Total Tables: 14
   NOTICE: 👤 Admin user created: admin@opticonnect.com (password: Admin@123)
   NOTICE: 🗺️ PostGIS enabled for spatial queries
   ```

5. **Once you see "ready to accept connections", press `Ctrl + C` to stop viewing logs**

6. ✅ **Your database is ready!**

---

## Part 4: Verify Database Setup

### Step 4.1: Check Container Status

#### 📝 What You'll Do:
Verify the PostgreSQL container is running correctly.

#### 🔧 Steps:

**A. Check if container is running:**

1. **In terminal, type:**
   ```bash
   docker-compose ps
   ```

2. **Press Enter**

3. **✅ Expected Output:**
   ```
   NAME                      STATUS         PORTS
   opticonnect-postgres      Up 2 minutes   0.0.0.0:5432->5432/tcp
   ```

4. **If STATUS shows "Up", container is running!** ✅

**B. Alternative - Check in Docker Desktop:**

1. **Open Docker Desktop app**
   - Click Docker icon in system tray
   - Click "Dashboard"

2. **You should see:**
   - Container name: `opticonnect-postgres`
   - Status: **Green** "RUNNING"
   - Port: `5432:5432`

3. ✅ If it shows green RUNNING, you're good!

### Step 4.2: Verify Database Tables

#### 📝 What You'll Do:
Connect to the database and check that all tables were created.

#### 🔧 Steps:

**A. List all tables:**

1. **In terminal, type this command:**
   ```bash
   docker-compose exec postgres psql -U opticonnect_user -d opticonnect_db -c "\dt"
   ```

2. **Press Enter**

3. **✅ Expected Output - You should see 14 tables:**
   ```
                      List of relations
    Schema |        Name         | Type  |      Owner
   --------+---------------------+-------+-----------------
    public | analytics_data      | table | opticonnect_user
    public | audit_logs          | table | opticonnect_user
    public | data_permissions    | table | opticonnect_user
    public | infrastructure      | table | opticonnect_user
    public | regions             | table | opticonnect_user
    public | system_config       | table | opticonnect_user
    public | tool_data           | table | opticonnect_user
    public | ui_preferences      | table | opticonnect_user
    public | user_group_members  | table | opticonnect_user
    public | user_groups         | table | opticonnect_user
    public | users               | table | opticonnect_user
    public | user_activity_summary     | view  | opticonnect_user
    public | infrastructure_with_details | view | opticonnect_user
   (14 rows)
   ```

4. ✅ **If you see these tables, database schema is created!**

**B. Verify admin user exists:**

1. **In terminal, type:**
   ```bash
   docker-compose exec postgres psql -U opticonnect_user -d opticonnect_db -c "SELECT id, email, name, role FROM users;"
   ```

2. **Press Enter**

3. **✅ Expected Output:**
   ```
    id |         email          |         name         | role
   ----+------------------------+----------------------+-------
     1 | admin@opticonnect.com  | System Administrator | admin
   (1 row)
   ```

4. ✅ **If you see the admin user, authentication will work!**

**C. Verify PostGIS is working:**

1. **In terminal, type:**
   ```bash
   docker-compose exec postgres psql -U opticonnect_user -d opticonnect_db -c "SELECT PostGIS_version();"
   ```

2. **Press Enter**

3. **✅ Expected Output:**
   ```
                            postgis_version
   ------------------------------------------------------------------
    3.3 USE_GEOS=1 USE_PROJ=1 USE_STATS=1
   (1 row)
   ```

4. ✅ **If you see version 3.x, PostGIS is working!**

---

## Part 5: Start Backend Server

### Step 5.1: Start the Backend

#### 📝 What You'll Do:
Start your Node.js backend server and connect it to the database.

#### 🔧 Steps:

**A. Open a NEW terminal in VS Code:**

1. **Keep the current terminal open**
2. **Click the "+" button** in terminal panel (top-right of terminal)
   - OR: Terminal → New Terminal
3. **A second terminal tab opens**

**B. Navigate to backend folder:**

1. **In the new terminal, type:**
   ```bash
   cd backend
   ```

2. **Press Enter**

3. **Prompt should change to:** `.../New/backend>`

**C. Start the backend server:**

1. **Type:**
   ```bash
   npm run dev
   ```

2. **Press Enter**

3. **⏳ Wait for server to start (takes 5-10 seconds)**

4. **✅ Expected Output - You should see:**
   ```

   ╔═══════════════════════════════════════════════════╗
   ║   🚀 OptiConnect Backend Server Started          ║
   ╚═══════════════════════════════════════════════════╝

   ✅ Connected to PostgreSQL database
   📍 Server URL:     http://localhost:5000
   📊 Health Check:   http://localhost:5000/health
   📝 Environment:    development
   🔗 CORS Origin:    http://localhost:3001
   🗄️  Database:       opticonnect_db@localhost:5432

   📌 API Endpoints:
      POST   /api/auth/login
      GET    /api/auth/profile
      POST   /api/auth/register
      GET    /api/users
      GET    /api/infrastructure
      POST   /api/infrastructure
      GET    /api/tool-data
      POST   /api/tool-data

   ✨ Ready to accept connections!

   2024-01-15T10:30:00.000Z - GET /health
   ```

5. ✅ **If you see this beautiful output, backend is running!**

6. **⚠️ IMPORTANT: Keep this terminal running!** Do not close it or press Ctrl+C

---

## Part 6: Test Everything Works

### Step 6.1: Test Database Connection

#### 📝 What You'll Do:
Test that the backend can connect to the database.

#### 🔧 Steps:

**A. Open a THIRD terminal:**

1. **Click the "+" button** in terminal panel again
2. **A third terminal tab opens**

**B. Test health endpoint:**

1. **Type:**
   ```bash
   curl http://localhost:5000/health
   ```

2. **Press Enter**

3. **✅ Expected Output:**
   ```json
   {
     "status": "healthy",
     "timestamp": "2024-01-15T10:30:00.000Z",
     "database": "connected",
     "version": "1.0.0"
   }
   ```

4. ✅ **If you see this, database connection works!**

### Step 6.2: Test Login API

#### 📝 What You'll Do:
Test user authentication with the admin account.

#### 🔧 Steps:

**A. Test login:**

1. **In the third terminal, type:**
   ```bash
   curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@opticonnect.com\",\"password\":\"Admin@123\"}"
   ```

2. **Press Enter**

3. **✅ Expected Output:**
   ```json
   {
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImVtYWlsIjoiYWRtaW5Ab3B0aWNvbm5lY3QuY29tIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzA1MzE0NjAwLCJleHAiOjE3MDU5MTk0MDB9.xxxxxxxxxxxxxxxxx",
     "user": {
       "id": 1,
       "email": "admin@opticonnect.com",
       "name": "System Administrator",
       "role": "admin"
     }
   }
   ```

4. ✅ **If you see a token and user info, authentication works!**

5. **Copy the token value** (the long string after "token":) - you'll need this for authenticated requests

### Step 6.3: Test Authenticated API

#### 📝 What You'll Do:
Test an API endpoint that requires authentication.

#### 🔧 Steps:

1. **Replace YOUR_TOKEN_HERE with the token you copied:**
   ```bash
   curl http://localhost:5000/api/auth/profile -H "Authorization: Bearer YOUR_TOKEN_HERE"
   ```

2. **Press Enter**

3. **✅ Expected Output:**
   ```json
   {
     "id": 1,
     "email": "admin@opticonnect.com",
     "name": "System Administrator",
     "role": "admin",
     "permissions": ["*"],
     "assigned_states": [],
     "department": null,
     "phone_number": null,
     "employee_id": null,
     "created_at": "2024-01-15T10:00:00.000Z",
     "last_login": "2024-01-15T10:30:00.000Z"
   }
   ```

4. ✅ **If you see user profile data, everything is working perfectly!**

---

## Part 7: Daily Usage

### Starting Your Work

**Every time you want to work on OptiConnect:**

1. **Start Docker Desktop** (if not running)
   - Docker should auto-start with Windows
   - Check system tray for Docker icon

2. **Start database** (if not already running):
   ```bash
   docker-compose up -d
   ```

3. **Start backend:**
   ```bash
   cd backend
   npm run dev
   ```

4. **Start frontend** (in another terminal):
   ```bash
   npm start
   ```

### Stopping Your Work

**When you're done for the day:**

1. **Stop backend:** Press `Ctrl + C` in backend terminal

2. **Stop frontend:** Press `Ctrl + C` in frontend terminal

3. **Stop database** (optional - data is preserved):
   ```bash
   docker-compose down
   ```

4. **Docker Desktop** can be left running or closed

⚠️ **Note:** Your data is safe even if you stop the container. It's stored in a Docker volume.

---

## Part 8: Useful Docker Commands

### Check Container Status

```bash
docker-compose ps
```

Shows if container is running.

### View Database Logs

```bash
docker-compose logs -f postgres
```

See what the database is doing. Press `Ctrl+C` to stop viewing.

### Restart Database

```bash
docker-compose restart
```

Restarts the container (useful if something goes wrong).

### Stop Database

```bash
docker-compose down
```

Stops the container. Data is preserved.

### Access Database Shell

```bash
docker-compose exec postgres psql -U opticonnect_user -d opticonnect_db
```

Opens PostgreSQL command line. Type `\q` to exit.

### View All Tables

```bash
docker-compose exec postgres psql -U opticonnect_user -d opticonnect_db -c "\dt"
```

Lists all database tables.

### Delete Everything (⚠️ Destroys Data!)

```bash
docker-compose down -v
```

**WARNING:** This deletes the database and ALL data. Only use if you want to start fresh.

---

## Part 9: Optional - Install pgAdmin (GUI)

### Step 9.1: Install pgAdmin

If you want a visual database management tool:

**A. Download pgAdmin:**

1. Go to: https://www.pgadmin.org/download/
2. Click "Windows"
3. Download the installer
4. Run installer and follow wizard

**B. Add Database Connection:**

1. Open pgAdmin
2. Right-click "Servers" → Create → Server
3. **General tab:**
   - Name: `OptiConnect Docker`
4. **Connection tab:**
   - Host name/address: `localhost`
   - Port: `5432`
   - Maintenance database: `opticonnect_db`
   - Username: `opticonnect_user`
   - Password: `OptiConnect@2025`
   - ✅ Save password: Yes
5. Click "Save"

**C. Browse your database:**
- Servers → OptiConnect Docker → Databases → opticonnect_db → Schemas → public → Tables
- You'll see all 14 tables!

---

## Troubleshooting

### Issue 1: Docker Desktop won't start

**Error:** "Docker Desktop is starting..." but never finishes

**Solution:**
1. Restart computer
2. Open Docker Desktop as Administrator:
   - Right-click Docker Desktop
   - "Run as administrator"

### Issue 2: Port 5432 already in use

**Error:** `port is already allocated`

**Solution A - Stop Windows PostgreSQL:**
```bash
net stop postgresql-x64-14
```

**Solution B - Use different port:**

Edit `docker-compose.yml`:
```yaml
ports:
  - "5433:5432"  # Changed to 5433
```

Edit `backend/.env`:
```env
DB_PORT=5433
```

Then restart:
```bash
docker-compose down
docker-compose up -d
```

### Issue 3: Container keeps restarting

**Check logs:**
```bash
docker-compose logs postgres
```

Look for error messages. Common causes:
- Port conflict (see Issue 2)
- Corrupted volume (delete and recreate)

### Issue 4: Cannot connect to database

**Check:**

1. Is container running?
   ```bash
   docker-compose ps
   ```

2. Are logs showing errors?
   ```bash
   docker-compose logs postgres
   ```

3. Is Docker Desktop running?
   - Check system tray

4. Restart everything:
   ```bash
   docker-compose restart
   cd backend
   npm run dev
   ```

### Issue 5: schema.sql not executed

**Symptom:** Tables don't exist

**Solution:**

Database initialization only runs on first startup with empty volume.

**Delete and recreate:**
```bash
docker-compose down -v
docker-compose up -d
docker-compose logs -f postgres
```

Wait for "ready to accept connections" and check tables again.

### Issue 6: Backend can't connect to database

**Error:** `ECONNREFUSED` or `Connection refused`

**Check:**

1. Is Docker container running?
   ```bash
   docker-compose ps
   ```

2. Is backend using correct credentials?
   - Check `backend/.env`
   - Should match docker-compose.yml

3. Wait a bit:
   - Database takes 10-15 seconds to fully start
   - Try again after waiting

---

## Summary - What You Did

✅ **Installed Docker Desktop** - Container platform for running PostgreSQL

✅ **Created docker-compose.yml** - Configured PostgreSQL 14 with PostGIS 3.3

✅ **Created schema.sql** - Database tables definition

✅ **Started PostgreSQL container** - Running database in Docker

✅ **Verified database** - Checked tables, admin user, and PostGIS

✅ **Started backend server** - Node.js/Express API connected to database

✅ **Tested APIs** - Verified health check, login, and authentication

---

## Next Steps

Now that your backend is running with database:

1. ✅ **Keep backend running** in one terminal
2. ✅ **Start frontend** in another terminal: `npm start`
3. ✅ **Connect frontend to backend** - Follow BACKEND_SETUP_GUIDE.md Phase 4
4. ✅ **Test full stack** - Login from frontend, save data, see it in database

**Your database is persistent!** Even if you restart Docker or computer, your data remains.

**Need help?** Check BACKEND_SETUP_GUIDE.md for frontend integration steps!

---

## Quick Start (3 Steps!)

### Step 1: Start PostgreSQL with PostGIS

Open terminal in VS Code (`` Ctrl + ` ``) and run:

```bash
docker-compose up -d
```

✅ **Expected Output:**
```
[+] Running 2/2
 ✔ Network new_default        Created
 ✔ Container opticonnect-postgres  Started
```

**What this does:**
- Downloads PostgreSQL 14 with PostGIS 3.3 (first time only, ~200MB)
- Creates database: `opticonnect_db`
- Creates user: `opticonnect_user`
- Automatically runs schema.sql to create all tables
- Starts on port 5432

### Step 2: Wait for Database to Initialize

```bash
docker-compose logs -f postgres
```

Wait until you see:
```
opticonnect-postgres | PostgreSQL init process complete; ready for start up.
opticonnect-postgres | database system is ready to accept connections
```

Press `Ctrl + C` to stop viewing logs.

### Step 3: Verify Database is Ready

```bash
docker-compose exec postgres psql -U opticonnect_user -d opticonnect_db -c "\dt"
```

✅ **Expected Output:** List of 14 tables (users, infrastructure, tool_data, etc.)

---

## Docker Commands Cheat Sheet

**Start database:**
```bash
docker-compose up -d
```

**Stop database:**
```bash
docker-compose down
```

**View logs:**
```bash
docker-compose logs -f postgres
```

**Check if running:**
```bash
docker-compose ps
```

**Access database shell:**
```bash
docker-compose exec postgres psql -U opticonnect_user -d opticonnect_db
```

**Restart database:**
```bash
docker-compose restart
```

**Delete everything (⚠️ destroys all data):**
```bash
docker-compose down -v
```

---

## Verify Admin User

```bash
docker-compose exec postgres psql -U opticonnect_user -d opticonnect_db -c "SELECT id, email, name, role FROM users;"
```

✅ **Expected:**
```
 id |         email          |         name         | role
----+------------------------+----------------------+-------
  1 | admin@opticonnect.com  | System Administrator | admin
```

---

## Connect with pgAdmin (Optional)

If you want a GUI:

1. **Download pgAdmin:** https://www.pgadmin.org/download/
2. **Install and open pgAdmin**
3. **Add New Server:**
   - Name: `OptiConnect Docker`
   - Host: `localhost`
   - Port: `5432`
   - Database: `opticonnect_db`
   - Username: `opticonnect_user`
   - Password: `OptiConnect@2025`

---

## Start Backend Server

Once database is running:

```bash
cd backend
npm run dev
```

✅ **Expected Output:**
```
╔═══════════════════════════════════════════════════╗
║   🚀 OptiConnect Backend Server Started          ║
╚═══════════════════════════════════════════════════╝

✅ Connected to PostgreSQL database
📍 Server URL:     http://localhost:5000
```

---

## Test Everything Works

**1. Test database connection:**
```bash
curl http://localhost:5000/health
```

**2. Test login:**
```bash
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@opticonnect.com\",\"password\":\"Admin@123\"}"
```

✅ **Expected:** Returns JWT token and user info

---

## Troubleshooting

### Port 5432 already in use

If you have PostgreSQL already installed:

**Option 1: Stop Windows PostgreSQL service**
```bash
net stop postgresql-x64-14
```

**Option 2: Change Docker port**

Edit `docker-compose.yml`:
```yaml
ports:
  - "5433:5432"  # Use port 5433 instead
```

Then update `backend/.env`:
```env
DB_PORT=5433
```

### Container keeps restarting

View logs to see error:
```bash
docker-compose logs postgres
```

### Cannot connect to database

1. Check container is running:
   ```bash
   docker-compose ps
   ```

2. Check logs:
   ```bash
   docker-compose logs -f postgres
   ```

3. Restart container:
   ```bash
   docker-compose restart
   ```

---

## Advantages of Docker Setup

✅ **Easy Installation** - One command to set up everything
✅ **No Windows conflicts** - Isolated from system
✅ **Easy cleanup** - Remove everything with one command
✅ **Consistent** - Works the same on any computer
✅ **Auto schema** - Database tables created automatically
✅ **Fast reset** - Delete and recreate in seconds

---

## Database Persistence

Your data is stored in a Docker volume named `postgres_data`.

**To backup data:**
```bash
docker-compose exec postgres pg_dump -U opticonnect_user opticonnect_db > backup.sql
```

**To restore data:**
```bash
docker-compose exec -T postgres psql -U opticonnect_user -d opticonnect_db < backup.sql
```

---

## Complete Workflow

**Start your day:**
```bash
# 1. Start database
docker-compose up -d

# 2. Start backend (new terminal)
cd backend
npm run dev

# 3. Start frontend (new terminal)
npm start
```

**End your day:**
```bash
# Stop everything (data is preserved)
docker-compose down
```

---

## Next Steps

1. ✅ Start Docker database: `docker-compose up -d`
2. ✅ Verify tables exist
3. ✅ Start backend: `cd backend && npm run dev`
4. ✅ Test API endpoints
5. ✅ Connect frontend to backend (Phase 4 in BACKEND_SETUP_GUIDE.md)

**Need help?** Check the main BACKEND_SETUP_GUIDE.md for detailed frontend integration!