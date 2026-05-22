# ShopSphere - Full-Stack E-Commerce Application

ShopSphere is a full-stack MERN (MongoDB, Express, React, Node.js) e-commerce web application built as an internship project. It features a complete shopping cart, user authentication, checkout process, and a dedicated admin dashboard for product and order management.

## 🚀 Key Features

* **User Authentication:** Secure login and registration using JWT and bcrypt.
* **Product Catalog:** Browse products fetched dynamically from a MongoDB database.
* **Shopping Cart:** Global state management for adding/removing items and calculating totals.
* **Checkout Process:** Multi-step checkout with shipping and tax calculations.
* **Order Tracking:** Users can view their past orders and current delivery status.
* **Admin Dashboard:** Role-based access control allowing administrators to Create/Delete products and update order delivery statuses.

## 🛠️ Tech Stack

* **Frontend:** React (Vite), React Router, Axios, Context API
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Authentication:** JSON Web Tokens (JWT), bcryptjs

## ⚙️ How to Run the Project Locally

### 1. Prerequisites
Ensure you have Node.js and MongoDB installed on your machine.

### 2. Environment Variables
Create a `.env` file in the `backend` folder and add the following:
\`\`\`env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
\`\`\`

### 3. Install Dependencies
Open a terminal and install dependencies for both the frontend and backend:
\`\`\`bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
\`\`\`

### 4. Run the Application
You will need two terminal windows to run both servers simultaneously.

**Terminal 1 (Backend):**
\`\`\`bash
cd backend
npm run dev
\`\`\`

**Terminal 2 (Frontend):**
\`\`\`bash
cd frontend
npm run dev
\`\`\`

The application will be running at `http://localhost:3000`.