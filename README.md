# Task Manager Application

A full-stack task management application built with React frontend and Node.js backend.

## Features

- User authentication (sign up, sign in, logout)
- Task management (create, read, update, delete)
- Task status management (TODO, IN_PROGRESS, DONE)
- Responsive design
- JWT token authentication
- SQLite database

## Quick Start with Docker

### Prerequisites

- Docker
- Docker Compose

### Docker Setup

1. Clone the repository:

```bash
git clone <repository-url>
cd test-task-1
```

2. Build and run with Docker Compose:

```bash
docker-compose up --build
```

3. Access the application:

- Frontend: http://localhost
- Backend API: http://localhost:5000

### Docker Commands

```bash
# Start services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# Rebuild images
docker-compose up --build

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

## Manual Setup

### Prerequisites

- Node.js 18+
- npm

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create environment file (optional):

```bash
cp env.example .env
```

4. Start development server:

```bash
npm run start:dev
```

Backend will be available at http://localhost:3000

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

Frontend will be available at http://localhost:5173

## API Endpoints

### Authentication

- `POST /api/auth/sign-up` - User registration
- `POST /api/auth/sign-in` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - User logout

### Tasks

- `GET /api/users/me/tasks` - Get user tasks
- `POST /api/users/me/tasks` - Create new task
- `PUT /api/users/me/tasks/:id` - Update task
- `DELETE /api/users/me/tasks/:id` - Delete task

## Environment Variables

### Backend (.env)

```
APP_PORT=3000
APP_HOST=0.0.0.0
SQLITE=./database.sqlite
APP_FRONT_URL=http://localhost:5173
JWT_ACCESS_SECRET=your_access_secret_key_here
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_SECRET=your_refresh_secret_key_here
JWT_REFRESH_EXPIRATION=7d
```

## Project Structure

```
test-task-1/
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── services/       # Business logic
│   │   ├── models/         # Database models
│   │   ├── routers/        # API routes
│   │   └── main.ts         # Entry point
│   └── Dockerfile
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Redux store
│   │   └── main.tsx        # Entry point
│   └── Dockerfile
└── docker-compose.yml      # Docker orchestration
```

## Technologies Used

### Backend

- Node.js
- Express.js
- Sequelize ORM
- SQLite
- JWT Authentication
- TypeScript

### Frontend

- React 19
- TypeScript
- Redux Toolkit
- React Router
- Vite
- CSS Modules

## Development

### Available Scripts

#### Backend

```bash
npm run build        # Build TypeScript
npm run start:dev    # Start development server
npm run start        # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
```

#### Frontend

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Troubleshooting

### Docker Issues

- If port 80 is occupied, change frontend port in docker-compose.yml
- If port 5000 is occupied, change backend port in docker-compose.yml

### Database Issues

- Database file is automatically created on first run
- Database is persisted in Docker volume

### CORS Issues

- Backend is configured to accept requests from frontend
- Update APP_FRONT_URL in backend environment if needed
