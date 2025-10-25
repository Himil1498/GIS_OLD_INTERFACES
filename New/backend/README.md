# OptiConnect Backend

Node.js/Express backend server with PostgreSQL and PostGIS for the OptiConnect GIS platform.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Edit `.env` file with your database credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=opticonnect_db
DB_USER=opticonnect_user
DB_PASSWORD=your_password_here
JWT_SECRET=your_secret_key_here
```

### 3. Start Development Server

```bash
npm run dev
```

Server will start on http://localhost:5000

### 4. Test the API

**Health Check:**
```bash
curl http://localhost:5000/health
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@opticonnect.com","password":"Admin@123"}'
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get current user profile (requires auth)
- `POST /api/auth/register` - Create new user (admin only, requires auth)

### Users
- `GET /api/users` - Get all users (admin only, requires auth)
- `GET /api/users/:id` - Get user by ID (requires auth)

### Infrastructure
- `GET /api/infrastructure` - Get all infrastructure (requires auth)
- `POST /api/infrastructure` - Create infrastructure (requires auth)
- `PUT /api/infrastructure/:id` - Update infrastructure (requires auth)
- `DELETE /api/infrastructure/:id` - Delete infrastructure (requires auth)

### Tool Data (Distance, Polygon, Elevation, Radius)
- `GET /api/tool-data` - Get all tool data (requires auth)
- `GET /api/tool-data?type=radius` - Get tool data by type (requires auth)
- `POST /api/tool-data` - Create tool data (requires auth)
- `PUT /api/tool-data/:id` - Update tool data (requires auth)
- `DELETE /api/tool-data/:id` - Delete tool data (requires auth)

## Scripts

- `npm run dev` - Start development server with auto-reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server (requires build first)

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts      # PostgreSQL connection
│   ├── middleware/
│   │   └── auth.ts          # JWT authentication
│   ├── routes/
│   │   ├── auth.ts          # Authentication routes
│   │   ├── users.ts         # User management routes
│   │   ├── infrastructure.ts # Infrastructure routes
│   │   └── toolData.ts      # Tool data routes
│   └── server.ts            # Express server entry point
├── .env                     # Environment variables
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
└── nodemon.json             # Nodemon config

```

## Default Credentials

**Admin User:**
- Email: `admin@opticonnect.com`
- Password: `Admin@123`

## Technologies

- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **PostgreSQL** - Database
- **PostGIS** - Spatial queries
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Development

The server uses `nodemon` to automatically restart when you make changes to TypeScript files in the `src/` directory.

## Production Build

```bash
# Build TypeScript
npm run build

# Start production server
npm start
```

## Troubleshooting

### Cannot connect to database
- Check PostgreSQL is running
- Verify credentials in `.env`
- Ensure `opticonnect_db` database exists

### JWT errors
- Check `JWT_SECRET` is set in `.env`
- Token might be expired - login again

### CORS errors
- Verify `CORS_ORIGIN` matches your frontend URL
- Default: `http://localhost:3001`

## Support

See main project README and BACKEND_SETUP_GUIDE.md for detailed setup instructions.