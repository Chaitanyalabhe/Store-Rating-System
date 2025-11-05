#  Store Rating System

A full-stack web application that allows users to rate and review stores.  
Built with **React (frontend)**, **Node.js + Express (backend)**, and **PostgreSQL** as the database.  

The app includes authentication, role-based access, and an intuitive admin dashboard for managing stores and ratings.

---

##  Features

-  **User Authentication (Login / Register)**
-  **Role-based Access Control** — Admin, Store Owner, and User
-  **Store Management** — Create, Read, Update, Delete
-  **Rating & Review System** with average and recent ratings
-  **Admin Dashboard** for store analytics
-  **Modern, Responsive, and Scroll-friendly UI (React + Tailwind/MUI)**
-  **JWT Token-based Authentication**
-  **RESTful API Integration** (Axios + Express)
-  **Pagination Support** — Efficiently loads store and rating data page by page for better performance
-  **Skeleton Loading UI** — Displays animated placeholders while data is being fetched, enhancing user experience


---

##  Tech Stack

### Frontend
- React.js  
- Axios  
- React Router DOM  
- Lucide Icons / Material-UI  
- Tailwind CSS  

### Backend
- Node.js  
- Express.js  
- PostgreSQL  
- Sequelize ORM  
- JWT Authentication  
- Express Validator  
- CORS Middleware  

---

##  Project Structure

```
store-rating-system/
├── backend/                  # Node.js + Express backend
│   ├── config/               # Database & JWT config
│   ├── controllers/          # Route controllers (Auth, Store, Rating)
│   ├── middleware/           # Authentication & Role check middlewares
│   ├── models/               # Sequelize models (User, Store, Rating)
│   ├── routes/               # API route definitions
│   ├── seeders/              # Optional demo data
│   └── server.js             # Backend entry point
│
└── frontend/                 # React frontend
    ├── public/               # Static assets
    ├── src/                  # Main source folder
    │   ├── components/       # Reusable UI components
    │   ├── pages/            # Page components (Login, Dashboard, etc.)
    │   ├── context/          # Auth context and user session logic
    │   ├── api/              # Axios API calls
    │   ├── assets/           # Images, icons
    │   └── App.jsx           # Main React component
    └── package.json          # Frontend dependencies
```

---

##  Setup & Installation

###  Backend Setup

```bash
cd backend
npm install
```

#### Configure Database Connection
Open `backend/config/config.js` and set your PostgreSQL credentials:
```js
module.exports = {
  development: {
    username: "chaitanya",
    password: "chaitanyalabhe",
    database: "StoreRatingSystem",
    host: "localhost",
    dialect: "postgres"
  }
};
```

#### Create Database
```bash
psql -U your_postgres_username -c "CREATE DATABASE store_rating;"
```

#### Run Migrations
```bash
npx sequelize-cli db:migrate
```

#### (Optional) Seed Data
```bash
npx sequelize-cli db:seed:all
```

#### Start Backend Server
```bash
npm start
```
Server runs at: **http://localhost:8080**

---

### Frontend Setup

```bash
cd frontend
npm install
npm start
```
Frontend runs at: **http://localhost:3000**

---

##  Authentication Flow

1. User logs in → backend sends **JWT token**
2. Token is saved in `localStorage`
3. On refresh, frontend restores user data from token
4. Token is verified by Express middleware for every protected route

---

##  API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | User login |

### Stores
| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | `/api/stores` | Get all stores |
| GET | `/api/stores/:id` | Get store by ID |
| POST | `/api/stores` | Create store (Admin/Owner) |
| PUT | `/api/stores/:id` | Update store (Admin/Owner) |
| DELETE | `/api/stores/:id` | Delete store (Admin) |

### Ratings
| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | `/api/ratings/store/:storeId` | Get ratings for a specific store |
| POST | `/api/ratings` | Add a new rating |
| PUT | `/api/ratings/:id` | Update rating |
| DELETE | `/api/ratings/:id` | Delete rating |

---

##  Role-Based Access

| Role | Capabilities |
|------|---------------|
| **Admin** | Manage all stores, users, and ratings |
| **Store Owner** | Manage own stores and view ratings |
| **User** | View stores, submit and edit ratings |

---

##  Sample Users (Seed Data)

| Role | Email | Password |
|------|--------|-----------|
| Admin | `admin@test.com` | `Admin@123` |
| Store Owner | `Owner@test.com` | `Owner@123` |
| User | `User@test.com` | `User@123` |

---

##  Available Scripts

### Backend
| Command | Description |
|----------|-------------|
| `npm start` | Run server |
| `npm run dev` | Run server with nodemon |
| `npx sequelize-cli db:migrate` | Run migrations |
| `npx sequelize-cli db:seed:all` | Seed demo data |

### Frontend
| Command | Description |
|----------|-------------|
| `npm start` | Run development server |
| `npm run build` | Build for production |
| `npm test` | Run tests |

---

##  Contributing

1. Fork the repo  
2. Create your feature branch  
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. Commit changes  
   ```bash
   git commit -m "Add amazing feature"
   ```
4. Push to branch  
   ```bash
   git push origin feature/amazing-feature
   ```
5. Open a Pull Request 

---

##  License

This project is licensed under the **MIT License**.
