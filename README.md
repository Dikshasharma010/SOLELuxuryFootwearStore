# SOLE - Luxury Footwear Store

SOLE is a luxury footwear e-commerce website designed to showcase elegant and premium footwear collections.

## Features

- Luxury footwear product catalogue
- Product categories
- Product search
- Shopping cart interface
- Wishlist functionality
- Product ratings
- Newsletter subscription interface
- Responsive user interface
- REST API for product data

## Technologies Used

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React

### Backend
- Node.js
- Express.js
- CORS
- dotenv

## Project Structure

```text
SOLE Luxury Footwear Store/
├── src/
├── backend/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── public/
├── package.json
└── README.md
```

## How to Run the Project

### 1. Frontend

Open the project folder in a terminal and run:

```bash
npm install
npm run dev
```

### 2. Backend

Open another terminal and run:

```bash
cd backend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend status |
| GET | `/api/health` | Health check |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get a product by ID |

## GitHub Repository

https://github.com/Dikshasharma010/SOLELuxuryFootwearStore

## Project Purpose

This project is developed for academic purposes to demonstrate frontend development, backend API integration, and e-commerce website functionality.
