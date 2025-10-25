# Database Folder

This folder contains the database schema for OptiConnect.

## Files

- **`schema.sql`** - Complete database schema with all tables, indexes, triggers, and seed data

## What This Schema Creates

### Tables (14 total):
1. **users** - User accounts with authentication
2. **user_groups** - User groups for permissions
3. **user_group_members** - Mapping users to groups
4. **infrastructure** - Telecom infrastructure (towers, POP, etc.)
5. **tool_data** - Saved measurements (distance, polygon, elevation, radius)
6. **regions** - Geographic regions for geofencing
7. **audit_logs** - System audit trail
8. **analytics_data** - Analytics and events tracking
9. **ui_preferences** - User interface preferences
10. **system_config** - System-wide configuration
11. **data_permissions** - Data sharing permissions

### Views (2 total):
1. **infrastructure_with_details** - Infrastructure with creator info
2. **user_activity_summary** - User activity statistics

### Features:
- ✅ PostGIS enabled for spatial queries
- ✅ Automatic timestamps with triggers
- ✅ Indexes for fast queries
- ✅ Foreign key relationships
- ✅ Data validation with CHECK constraints
- ✅ Admin user pre-created

## Admin User (Pre-created)

- **Email:** admin@opticonnect.com
- **Password:** Admin@123
- **Role:** admin

## How It's Used

### With Docker:
When you run `docker-compose up -d`, this schema.sql file is automatically executed on first startup, creating all tables and the admin user.

### Without Docker (Manual):
If using locally installed PostgreSQL, run:
```bash
psql -U opticonnect_user -d opticonnect_db -f schema.sql
```

## Notes

- This schema uses **PostGIS** extension for spatial data (location columns)
- All coordinates use **SRID 4326** (WGS 84 - GPS coordinates)
- Passwords are hashed with **bcrypt**
- JSON data is stored using **JSONB** for better performance