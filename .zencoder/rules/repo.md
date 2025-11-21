---
description: Repository Information Overview
alwaysApply: true
---

# Job Portal Application Information

## Summary
A full-stack job portal application with separate client and server components. The client is built with React, and the server uses Node.js with Express. The application supports multiple user roles (job seeker, employer, admin) with role-based access control.

## Structure
- **client/**: React frontend application with Tailwind CSS for styling
- **server/**: Node.js backend API with Express and MongoDB

## Projects

### Client (React Frontend)
**Configuration File**: package.json

#### Language & Runtime
**Language**: JavaScript (React)
**Version**: React 18.3.1
**Build System**: Webpack (via react-scripts)
**Package Manager**: npm

#### Dependencies
**Main Dependencies**:
- react: ^18.3.1
- react-dom: ^18.3.1
- react-router-dom: ^6.4.0
- axios: ^1.12.2
- react-hot-toast: ^2.5.2
- recharts: ^2.15.4
- socket.io-client: ^4.7.5

**Development Dependencies**:
- tailwindcss: ^3.4.0
- webpack: ^5.101.3
- eslint: ^8.57.1
- babel-loader: ^10.0.0

#### Build & Installation
```bash
cd client
npm install
npm start  # Development
npm run build  # Production build
```

#### Testing
**Framework**: Jest (via react-scripts)
**Run Command**:
```bash
npm test
```

### Server (Node.js Backend)
**Configuration File**: package.json

#### Language & Runtime
**Language**: JavaScript (Node.js)
**Version**: ES Modules (type: "module")
**Package Manager**: npm

#### Dependencies
**Main Dependencies**:
- express: ^4.21.2
- mongoose: ^8.6.0
- jsonwebtoken: ^9.0.2
- bcryptjs: ^2.4.3
- socket.io: ^4.7.5
- dotenv: ^16.4.5
- cors: ^2.8.5

**Development Dependencies**:
- nodemon: ^3.1.0

#### Build & Installation
```bash
cd server
npm install
npm run dev  # Development with auto-reload
npm start  # Production
```

#### Database
**Type**: MongoDB
**Connection**: Mongoose ORM
**Configuration**: Environment variables (MONGO_URI, DB_NAME)

## Key Features
- Multi-role authentication (job seeker, employer, admin)
- Job posting and application management
- Real-time messaging with Socket.IO
- Profile management for candidates
- Dashboard views for different user roles