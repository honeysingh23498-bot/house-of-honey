# House of Honey

House of Honey is a full-stack clothing storefront with a customer-facing React app and an admin dashboard. It is structured to satisfy the project milestones for frontend design, backend APIs, authentication, and deployment readiness.

## Tech Stack
- Frontend: React, React Router, Context API, plain CSS
- Backend: Node.js, Express, MongoDB with Mongoose
- Authentication: JWT, bcrypt
- Validation: custom client-side validation plus Express request validation

## Project Structure
- `client/` React application for customers and admins
- `server/` Express REST API with auth, products, orders, and dashboard stats

## Features Covered
- Responsive React component-based UI
- Client and admin routes with protected routing
- Forms with validation for login, register, checkout, and product management
- Express REST APIs with CRUD operations
- Database schema design for users, products, and orders
- JWT authentication, password hashing, and role-based access control
- Environment variable usage through `.env` files

## Local Setup
### 1. Backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```

### 2. Frontend
```bash
cd client
cp .env.example .env
npm install
npm run dev
```

## Environment Variables
### Server
- `PORT=5000`
- `MONGO_URI=mongodb://127.0.0.1:27017/house-of-honey`
- `JWT_SECRET=replace-with-a-strong-secret`
- `CLIENT_URL=http://localhost:5173`

### Client
- `VITE_API_URL=http://localhost:5000/api`

## API Summary
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` admin only
- `PUT /api/products/:id` admin only
- `DELETE /api/products/:id` admin only
- `POST /api/orders` authenticated users
- `GET /api/orders/my-orders` authenticated users
- `GET /api/orders` admin only
- `PATCH /api/orders/:id/status` admin only
- `GET /api/admin/stats` admin only

## Submission Checklist Mapping
- Frontend Design & Development: React UI, routing, responsive layout, form validation
- Backend Development & Database Connectivity: Express APIs, Mongoose schemas, CRUD, error handling
- Authentication & Security: JWT, bcrypt, RBAC, env vars
- Final Submission & Deployment: README, source code structure, deploy-ready split apps

## Deployment Notes
- Frontend can be deployed to Vercel or Netlify.
- Backend can be deployed to Render, Railway, or Cyclic-like Node hosting.
- Update CORS and environment variables in production.

## Deploy to Render and Vercel
### Render backend
1. Push this project to GitHub.
2. In Render, create a new Blueprint or Web Service from the repo.
3. Point Render to the `server/` app or use the included `render.yaml`.
4. Set environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CLIENT_URL` set to your deployed Vercel URL
5. Deploy and confirm `/api/health` works.

### Vercel frontend
1. Import the same GitHub repo into Vercel.
2. Set the project root directory to `client`.
3. Set `VITE_API_URL` to your Render backend URL plus `/api`.
   Example: `https://house-of-honey-api.onrender.com/api`
4. Deploy the project.

### Recommended order
1. Deploy backend on Render first
2. Copy the live Render API URL
3. Add that URL as `VITE_API_URL` in Vercel
4. Deploy frontend on Vercel
