# Pasovit Clothing E-commerce (MERN)

This is a simple full-stack clothing e-commerce web app built with the MERN stack for the Pasovit Backend Developer assignment.

## Tech Stack

- Backend: Node.js, Express.js, MongoDB (Mongoose)
- Auth: JWT + HTTP-only cookies, bcrypt
- Email: Nodemailer (Gmail)
- Frontend: React (Vite), React Router, Axios
- State: React Context for Auth + Cart, localStorage for guest cart

---

## 1. Setup Instructions

### Prerequisites

- Node.js v18+
- MongoDB running locally or a MongoDB Atlas URI

### Backend Setup

```bash
cd backend
cp .env.example .env   # then edit .env with your values
npm install
npm run dev            # or npm start
```

Key env vars in `.env`:

```env
PORT=5000
MONGO_URI=your_mongo_uri
JWT_SECRET=your_secret
CLIENT_URL=http://localhost:5173
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_app_password
```

### Seed Products

```bash
cd backend
node seedProducts.js
```

This inserts 20+ sample clothing products into MongoDB.

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` by default.

---

## 2. API Overview

### Auth

- `POST /api/auth/register` – register user
- `POST /api/auth/login` – login, returns user + sets `jwt` HTTP-only cookie
- `POST /api/auth/logout` – clears cookie
- `GET /api/auth/me` – current user (protected)

### Products

- `GET /api/products` – list products with:
  - `search`, `category`, `size`, `minPrice`, `maxPrice`, `page`, `limit`
- `GET /api/products/:id` – single product

### Cart (protected)

- `GET /api/cart`
- `POST /api/cart/add`
- `PUT /api/cart/update`
- `DELETE /api/cart/remove`

Cart works for:
- Guests: stored in `localStorage`
- Logged in: stored in MongoDB; guest cart is merged on login

### Orders (protected)

- `POST /api/orders` – creates order from user cart, basic stock validation, clears cart, sends confirmation email
- `GET /api/orders/:id` – get order details for success page

---

## 3. Frontend Routes

- `/` – Home (featured products)
- `/products` – All products with search + basic filters + pagination
- `/product/:id` – Product detail with size selection + Add to Cart
- `/login`, `/register` – Auth pages
- `/cart` – Cart page (update quantity, remove items)
- `/checkout` – Checkout summary + Place Order
- `/order/:id` – Order success page

---

## 4. Notes

- Focus is on backend logic, security, and full-stack integration.
- Styling is intentionally minimal.
- Nodemailer will log error if email env vars are missing instead of crashing the app.
