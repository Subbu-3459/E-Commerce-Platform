# 🛒 NexShop — E-Commerce Platform

A full-stack e-commerce web app built with **React (Vite)** on the frontend and **Java Spring Boot** on the backend, featuring RBAC authentication, product catalog, shopping cart, admin analytics, and mock payment checkout.

---

## 🗂️ Project Structure

```
d:\project_ai\
├── client/              # React + Vite frontend
│   └── src/
│       ├── context/     # AppContext (state management)
│       ├── components/  # Navbar, ProductCard, AuthCard, CartItemRow
│       └── pages/       # Home, Details, Cart, Admin, Payment
├── server/              # Spring Boot backend
│   ├── .env             # PostgreSQL connection string (edit this!)
│   └── src/main/java/com/example/ecommerce/
│       ├── model/       # User, Product, CartItem
│       ├── repository/  # JPA Repositories
│       ├── controller/  # Auth, Product, Cart, Admin, Payment
│       ├── security/    # TokenService, TokenFilter, SecurityConfig
│       ├── service/     # OrderTrackerService
│       └── config/      # DatabaseSeeder
├── node/                # Portable Node.js (auto-downloaded)
├── run-dev.ps1          # One-click launcher for both servers
└── setup_env.ps1        # Downloads portable Node.js
```

---

## 🚀 Quick Start

### Step 1 — Start Both Servers (One Command)

```powershell
cd d:\project_ai
powershell -ExecutionPolicy Bypass -File .\run-dev.ps1
```

This opens **two terminal windows**:
- **Backend**: `http://localhost:8080`
- **Frontend**: `http://localhost:5173`

---

### Step 2 — Open the App

Navigate to **http://localhost:5173** in your browser.

---

## 🔑 Default Accounts

| Role  | Username | Password  |
|-------|----------|-----------|
| Admin | `admin`  | `admin123` |
| User  | `user`   | `user123`  |

---

## 🗄️ Database

### Development Mode (Default — H2 In-Memory)

No setup needed. The H2 in-memory database starts automatically.

- **H2 Console**: http://localhost:8080/h2-console
- **JDBC URL**: `jdbc:h2:mem:ecomdb`
- **Username**: `sa`
- **Password**: `password`

The database is seeded with **20 products** across 4 categories and both default accounts on every startup.

---

### Production Mode (PostgreSQL)

1. **Edit** `server/.env` with your PostgreSQL credentials:

```env
DB_URL=jdbc:postgresql://localhost:5432/ecommerce
DB_USERNAME=your_postgres_username
DB_PASSWORD=your_postgres_password
```

2. **Create** the database in PostgreSQL:
```sql
CREATE DATABASE ecommerce;
```

3. **Switch the active profile** in `server/src/main/resources/application.properties`:
```properties
spring.profiles.active=prod
```

4. Restart the backend. Spring Boot will auto-create the tables.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **RBAC** | Role-based access — `USER` can shop, `ADMIN` manages catalog |
| **Category Filters** | Filter products by Electronics, Clothing, Home & Kitchen, Books |
| **Cart** | Multi-select checkbox cart with quantity controls and subtotals |
| **Mock Payment** | Simulated 3-step bank gateway with card form and success screen |
| **Product Seeding** | 20 auto-seeded fake products on first startup |
| **Order from Detail** | "Buy Now" on product detail directly redirects to checkout |
| **Admin Analytics** | Revenue, profit, orders, and active product count cards |
| **Admin CRUD** | Full create/edit/delete for products via Admin Dashboard |

---

## 🛠️ Manual Start (Without run-dev.ps1)

### Backend
```powershell
cd d:\project_ai\server
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.0.14.7-hotspot"
$env:Path = "$env:JAVA_HOME\bin;" + $env:Path
.\mvnw.cmd spring-boot:run
```

### Frontend (new terminal)
```powershell
cd d:\project_ai\client
$env:Path = "d:\project_ai\node\node-v20.11.1-win-x64;" + $env:Path
npm run dev
```

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | Public | Login and get token |
| POST | `/api/auth/signup` | Public | Register new user |
| GET | `/api/products` | Public | Get all products (optional `?category=`) |
| GET | `/api/products/{id}` | Public | Get single product |
| POST | `/api/products` | Admin | Create new product |
| PUT | `/api/products/{id}` | Admin | Update product |
| DELETE | `/api/products/{id}` | Admin | Delete product |
| GET | `/api/cart` | User | Get user's cart |
| POST | `/api/cart/add` | User | Add item to cart |
| PUT | `/api/cart/update` | User | Update item quantity/selection |
| DELETE | `/api/cart/remove/{productId}` | User | Remove item from cart |
| POST | `/api/payment/checkout` | User | Process mock checkout |
| GET | `/api/admin/analytics` | Admin | Get financial metrics |
