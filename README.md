# MakeMyTrip – Full Stack Travel Booking System

## Project Overview
MakeMyTrip is a full-stack travel booking website developed using React, Node.js, Express.js, and Supabase.

The application allows users to explore flights, hotels, and holiday packages and submit travel bookings. Booking information is stored in a Supabase PostgreSQL database.

## Technologies Used
- **Frontend:** React.js, Vite, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** Supabase PostgreSQL
- **API:** REST API
- **Version Control:** Git and GitHub

## Features
- Home page with travel search
- Flight search and listing
- Hotel search and listing
- Holiday package search
- Booking form
- Save booking details to Supabase
- View bookings in My Bookings
- Responsive user interface

## Project Structure

```text
MakeMyTrip/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   └── server.js
├── database/
│   └── schema.sql
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Anusri-1666/MakeMyTrip.git
```

Open the project folder:

```bash
cd MakeMyTrip
```

### 2. Setup Backend

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
PORT=5000
```

Add your Supabase project URL and secret key.

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local website:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check backend status |
| GET | `/test-db` | Test Supabase connection |
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings` | Retrieve bookings |

## Database
The project uses Supabase PostgreSQL.

Main tables:
- `profiles`
- `flights`
- `hotels`
- `holiday_packages`
- `bookings`

Booking details include customer name, email, travel date, number of travellers, item details, price, and booking status.

## Running the Project
The frontend and backend must run in separate terminals during local development.

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## Important Note
The frontend uses a local backend API during development. To make the complete application work online, the backend must also be deployed to a hosting service and the frontend API URL must be updated.

Never upload `.env` files or secret API keys to GitHub.

## Developer
**Anusri Avula**

BTech – Computer Science and Engineering (AI)
