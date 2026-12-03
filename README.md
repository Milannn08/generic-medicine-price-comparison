# Generic Medicine Price Comparison System

A full-stack web application for exploring generic medicine alternatives, comparing listed brand and generic prices, estimating potential savings, and locating medicine stores. The application also includes user accounts, favourites, search history, educational articles, and an admin area.

> **Important:** This is an academic/software project, not a medical decision tool. Price and medicine information is only as reliable as the data entered into its database. It does not replace advice from a qualified doctor or pharmacist. Do not change or stop prescribed medication based on this application.

## Features present in the source code

- Search medicines by name and related medicine information, with autocomplete
- View medicine details and compare stored brand and generic prices
- Calculate estimated savings
- User registration, login, password reset endpoints, and protected user dashboard
- Save favourite medicines and view search history
- Store finder with map components
- Educational articles about generic medicines and affordability
- Admin dashboard and management for medicines, users, articles, analytics, and CSV uploads

## Tech stack

**Frontend:** React, Vite, React Router, Tailwind CSS, Axios, Chart.js, React Leaflet / Leaflet

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT authentication, bcryptjs

## Project structure

```text
client/       React frontend
server/       Express API, MongoDB models, controllers, routes, and seed data
```

## Prerequisites

- Node.js and npm
- MongoDB (local instance or a MongoDB connection URI)

## Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd generic-medicine-price-comparison
```

### 2. Configure the backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and set your own MongoDB URI and a strong JWT secret. Never commit `.env`.

Start the API:

```bash
npm run dev
```

The API defaults to `http://localhost:5000`. A health endpoint is available at `/api/health`.

### 3. Configure the frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Vite runs the frontend at `http://localhost:5173` and proxies `/api` requests to the backend at `http://localhost:5000`.

## Optional sample data

The backend includes a seed script:

```bash
cd server
npm run seed
```

**Warning:** Review `server/data/seed.js` before running it. The current script deletes existing User, Medicine, Store, and Article records in the configured database before inserting sample records. It also creates demo accounts with hard-coded sample passwords. Use only a disposable development database, and change/remove demo credentials before any deployment. Never run this script against production data.

## API route groups

- `/api/auth` — registration, login, password reset, current user, favourites
- `/api/medicines` — search, autocomplete, details, comparison, savings, history
- `/api/stores` — store listing and search
- `/api/admin` — protected admin operations
- `/api/articles` — article listing and admin article management
- `/api/health` — API health check

## Configuration and security notes

- Keep real credentials in a local `server/.env` file only; it is ignored by Git.
- Replace the example JWT secret with a long, random value.
- Use a separate, disposable MongoDB database for sample seeding.
- Verify medicine details, prices, availability, and store information from reliable sources before relying on them.

## Current project status

This repository is prepared from the source archive. The code has been organized for version control, but the application has not yet been fully run-through or deployed as part of this repository preparation.
