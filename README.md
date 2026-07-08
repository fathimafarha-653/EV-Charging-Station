# VoltDrive

VoltDrive is a full-stack EV service platform built for managing charging station bookings and EV spare-parts sales in one system. It combines a React frontend with an Express and MongoDB backend, and it supports multiple role-based dashboards for customers, admins, charging station owners, and parts shop owners.

## What This Project Does

This project is designed to help the EV ecosystem work in one place:

- EV users can register, log in, search charging stations, book charging slots, make payments, search spare parts, add items to cart, and track bookings.
- Charging station owners can register their station, manage profile details, add charging slots, and view customer bookings.
- Parts shop owners can register their shop, add EV parts, manage stock, view orders, and update delivery progress.
- Admins can manage master data such as districts, places, categories, charger types, and admin accounts.

## How Many Users Are Supported?

In terms of system roles, VoltDrive supports **5 user types**:

1. Guest
2. Admin
3. EV User
4. Charging Station Owner
5. Parts Shop Owner

If we count only logged-in account roles, there are **4 authenticated user roles**:

1. Admin
2. EV User
3. Charging Station Owner
4. Parts Shop Owner

## Main Features

### Guest

- User registration
- Charging station registration
- Parts shop registration
- Login page for all account types

### Admin

- Manage districts
- Manage places
- Manage categories
- Manage charger types
- Add admin accounts

### EV User

- View and search charging stations
- Search by district, place, station name, and radius
- View available slots
- Book charging slots and continue to payment
- View booking history
- Search parts shops
- View parts by shop
- Add parts to cart
- Checkout and complete parts payment
- Track parts orders
- Manage profile and password

### Charging Station Owner

- Register station with image/proof and location details
- Manage profile
- Change password
- Add charging slots
- View customer bookings

### Parts Shop Owner

- Register shop with proof upload
- Manage profile
- Change password
- Add parts with images
- Add stock for each part
- View bookings
- Update order/cart status through delivery stages

## Tech Stack

### Frontend

- React 19
- Vite
- React Router
- Axios
- MUI
- CSS Modules

### Backend

- Node.js
- Express 5
- MongoDB
- Mongoose
- Multer for file uploads
- CORS

## Project Structure

```text
EV/
|- Client/
|  |- src/
|  |  |- Admin/
|  |  |- Guest/
|  |  |- User/
|  |  |- ChargingStation/
|  |  |- PartsShop/
|  |  `- Routes/
|  |- package.json
|  `- vite.config.js
|- Server/
|  |- public/uploads/
|  |- index.js
|  `- package.json
`- README.md
```

## Architecture Summary

- The frontend is a role-based React application.
- The backend is a single Express server file located at `Server/index.js`.
- MongoDB is used as the main database through Mongoose models.
- Uploaded files such as user photos, shop proofs, station proofs, and part images are stored in `Server/public/uploads`.
- The frontend currently calls the backend directly using `http://localhost:5000`.
- Session data such as logged-in user id and name is stored in `sessionStorage`.

## How To Run The Project

### Prerequisites

- Node.js and npm installed
- MongoDB access available

### 1. Run the backend

Open a terminal in the `Server` folder:

```bash
cd Server
npm install
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 2. Run the frontend

Open another terminal in the `Client` folder:

```bash
cd Client
npm install
npm run dev
```

The frontend will usually run on:

```text
http://localhost:5173
```

## How The Project Is Built

### Frontend build

The frontend is built with Vite.

```bash
cd Client
npm run build
```

This creates an optimized production build in:

```text
Client/dist
```

To preview the production build:

```bash
npm run preview
```

### Backend build

The backend does not use a separate compile step. It is a plain Node.js and Express application, so it runs directly from:

```text
Server/index.js
```

For development, the current script is:

```bash
npm run dev
```

## Database And Configuration Notes

- The MongoDB connection is currently written directly inside `Server/index.js`.
- The frontend API base URL is also hardcoded as `http://localhost:5000` in many frontend files.
- For a production-ready version, these values should be moved to environment variables.

## What Is Good About This Project

VoltDrive is a practical multi-role EV platform. Instead of solving only one problem, it connects:

- EV charging discovery
- Slot booking and payments
- EV spare-parts browsing
- Shop-side stock handling
- Delivery tracking
- Admin-side master data management

That makes it more than a simple demo. It is a real workflow-based application.

## About AJ

AJ is the creator behind this project, and the work reflects strong effort in building a useful EV ecosystem platform. This project shows AJ's interest in solving real-world problems with full-stack development, role-based design, and end-to-end user flows.

## Future Improvement Ideas

- Move database credentials and API URLs into `.env` files
- Split the backend into routes, controllers, and models instead of keeping everything in one file
- Add authentication security such as password hashing and token-based login
- Add approval workflows for shop and station registrations
- Add payment gateway integration
- Add testing for both frontend and backend

