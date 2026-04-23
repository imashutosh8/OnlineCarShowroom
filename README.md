# 🚗 Online Car Showroom

A full-stack web application for browsing, purchasing, and managing cars online. Built with **Spring Boot** on the backend and **React + Vite** on the frontend, featuring JWT authentication, role-based access control, an admin dashboard with sales analytics, and a modern glassmorphism dark-themed UI.

---

## ✨ Features

### 🛒 Customer Features
- **Browse Cars** — View all available cars with search/filter by brand or model
- **Car Details** — Detailed view with image, specs, pricing, and purchase option
- **User Registration & Login** — Secure sign-up/sign-in with JWT authentication
- **Place Orders** — Add cars to an order and submit for admin approval
- **Order Tracking** — View order history with real-time status updates (Pending → Approved/Rejected)
- **User Dashboard** — Profile info, order history, and account management

### 🔧 Admin Features
- **Inventory Management** — Full CRUD operations for cars (add, edit, delete)
- **Image Upload** — Upload car images with drag-and-drop support
- **Stock Tracking** — Monitor car quantities with automatic decrement on purchase
- **Order Management** — Approve or reject customer orders
- **Sales Analytics Dashboard** — Real-time stats including:
  - Total cars in stock & sold
  - Monthly and yearly revenue tracking
  - Revenue bar chart (last 12 months)
  - Order summary by status (Pending / Approved / Rejected)

---

## 🛠️ Tech Stack

| Layer        | Technology                                                                 |
|--------------|---------------------------------------------------------------------------|
| **Frontend** | React 19, Vite 8, React Router 7, Axios, Lucide React Icons              |
| **Backend**  | Java 21, Spring Boot 3.2.5, Spring Security, Spring Data JPA              |
| **Database** | H2 (embedded, file-based) — easily swappable to MySQL                     |
| **Auth**     | JWT (JSON Web Tokens) via jjwt 0.11.5                                     |
| **API Docs** | Swagger UI via SpringDoc OpenAPI 2.5                                      |
| **Styling**  | Vanilla CSS with Glassmorphism dark theme, Google Fonts (Outfit)          |
| **Build**    | Maven (backend), npm (frontend)                                           |

---

## 📁 Project Structure

```
Online Car Showroom/
├── src/                            # Spring Boot Backend
│   └── main/
│       ├── java/com/showroom/
│       │   ├── ShowroomApplication.java
│       │   ├── config/             # Security & CORS configuration
│       │   ├── controller/         # REST API controllers
│       │   │   ├── AuthController.java
│       │   │   ├── CarController.java
│       │   │   ├── OrderController.java
│       │   │   ├── AdminController.java
│       │   │   ├── UserController.java
│       │   │   └── WishlistController.java
│       │   ├── dto/                # Data Transfer Objects
│       │   ├── entity/             # JPA Entities
│       │   │   ├── Car.java
│       │   │   ├── User.java
│       │   │   ├── Order.java
│       │   │   ├── OrderItem.java
│       │   │   ├── Wishlist.java
│       │   │   └── Role.java
│       │   ├── exception/          # Custom exception handlers
│       │   ├── repository/         # Spring Data JPA repositories
│       │   ├── security/           # JWT filter, utility & UserDetailsService
│       │   └── service/            # Business logic layer
│       └── resources/
│           └── application.properties
│
├── frontend/                       # React Frontend
│   ├── src/
│   │   ├── App.jsx                 # App routing & protected routes
│   │   ├── main.jsx                # Entry point
│   │   ├── index.css               # Global styles & design system
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── CarCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx            # Car listing with search
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── CarDetail.jsx       # Single car view + purchase
│   │   │   ├── Dashboard.jsx       # User dashboard
│   │   │   └── AdminPanel.jsx      # Admin inventory & analytics
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Auth state management
│   │   └── services/
│   │       ├── api.js              # Axios instance
│   │       ├── authService.js
│   │       ├── carService.js
│   │       └── orderService.js
│   ├── package.json
│   └── vite.config.js
│
├── uploads/                        # Uploaded car images
├── data/                           # H2 database files
├── pom.xml                         # Maven configuration
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Java 21** or higher
- **Node.js 18+** and **npm**
- **Maven** (or use the included `mvnw` wrapper)

### 1. Clone the Repository

```bash
git clone https://github.com/imashutosh8/OnlineCarShowroom.git
cd OnlineCarShowroom
```

### 2. Start the Backend

```bash
# Using Maven wrapper (no Maven installation needed)
./mvnw spring-boot:run

# Or with Maven installed
mvn spring-boot:run
```

The backend server starts on **http://localhost:8085**

### 3. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server starts on **http://localhost:5173**

---

## 🔑 API Endpoints

### Authentication
| Method | Endpoint             | Description         | Auth Required |
|--------|----------------------|---------------------|:---:|
| POST   | `/api/auth/register` | Register a new user | ❌ |
| POST   | `/api/auth/login`    | Login & get JWT     | ❌ |

### Cars
| Method | Endpoint                 | Description              | Auth Required |
|--------|--------------------------|--------------------------|:---:|
| GET    | `/api/cars`              | List all cars (paginated, filterable) | ❌ |
| GET    | `/api/cars/{id}`         | Get car details          | ❌ |
| POST   | `/api/cars`              | Add a new car            | 🔒 Admin |
| PUT    | `/api/cars/{id}`         | Update a car             | 🔒 Admin |
| DELETE | `/api/cars/{id}`         | Delete a car             | 🔒 Admin |
| POST   | `/api/cars/{id}/image`   | Upload car image         | 🔒 Admin |

### Orders
| Method | Endpoint                         | Description              | Auth Required |
|--------|----------------------------------|--------------------------|:---:|
| GET    | `/api/orders`                    | Get user's orders        | 🔒 User |
| POST   | `/api/orders`                    | Place a new order        | 🔒 User |
| GET    | `/api/admin/orders`              | Get all orders           | 🔒 Admin |
| PUT    | `/api/admin/orders/{id}/status`  | Update order status      | 🔒 Admin |

### Admin Analytics
| Method | Endpoint            | Description               | Auth Required |
|--------|---------------------|---------------------------|:---:|
| GET    | `/api/admin/stats`  | Sales & revenue analytics | 🔒 Admin |

> 📄 **Swagger UI** available at: `http://localhost:8085/swagger-ui.html`

---

## 🔐 Authentication & Roles

The application uses **JWT-based authentication** with two roles:

| Role    | Access                                                     |
|---------|------------------------------------------------------------|
| `USER`  | Browse cars, view details, place orders, view dashboard    |
| `ADMIN` | All USER permissions + inventory management, order approval, analytics |

JWT tokens are passed via the `Authorization: Bearer <token>` header.

---

## ⚙️ Configuration

Key settings in `src/main/resources/application.properties`:

```properties
# Server port
server.port=8085

# H2 Database (file-based, persists across restarts)
spring.datasource.url=jdbc:h2:file:./data/showroomdb

# JWT secret & expiration (24 hours)
jwt.secret=<your-secret-key>
jwt.expiration=86400000

# File upload limit
spring.servlet.multipart.max-file-size=5MB
```

### Switching to MySQL

To use MySQL instead of H2, update `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/car_showroom
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driverClassName=com.mysql.cj.jdbc.Driver
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
```

---

## 🎨 UI Design

The frontend features a **premium dark theme** with:

- 🌑 Deep dark backgrounds (`#0B0E14`, `#151A22`)
- 🔷 Blue accent color system with neon cyan highlights
- 🪟 Glassmorphism panels with backdrop blur
- ✨ Gradient text effects and smooth fade-in animations
- 📱 Responsive grid layouts
- 🔤 **Outfit** font from Google Fonts
- 📊 Custom-built revenue bar charts (no chart library dependency)

---

## 📸 Pages Overview

| Page           | Route        | Description                                   |
|----------------|--------------|-----------------------------------------------|
| Home           | `/`          | Car listings grid with search bar             |
| Login          | `/login`     | User authentication                           |
| Register       | `/register`  | New user registration                         |
| Car Detail     | `/cars/:id`  | Full car details with buy option              |
| Dashboard      | `/dashboard` | User profile & order history (protected)      |
| Admin Panel    | `/admin`     | Inventory, orders & analytics (admin only)    |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/imashutosh8">Ashutosh</a>
</p>
