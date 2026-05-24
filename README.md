# AbilityBid – Inclusive Auction Platform for Creative Talent

AbilityBid is an online auction platform designed to support artists with disabilities by allowing them to showcase and auction their handmade art, crafts, and creative products.

## Tech Stack

- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Node.js with Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (email/password, stored in MongoDB)
- **Real-time:** Socket.io

## Project Structure

```
abilitybid/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
└── README.md
```

## Deploy online (phones & laptops)

See **[DEPLOY.md](./DEPLOY.md)** for the easiest free setup:

- **MongoDB Atlas** (database)
- **Render** (backend API)
- **Vercel** (React website)

---

## Installation (local)

### Prerequisites

- Node.js (v16 or higher)
- MongoDB running locally (`mongodb://localhost:27017`)
- npm

### Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (copy from `.env.example`):
   ```bash
   copy .env.example .env
   ```

4. Default `.env` values (local):
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/abilitybid
   JWT_SECRET=your_jwt_secret_key_change_in_production
   FRONTEND_URL=http://localhost:3000
   ```

### Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Optional `.env` (defaults match `src/config.js`):
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

## Commands to Run the Project

### Run Backend

```bash
cd backend
npm start
```

For development with auto-reload:
```bash
npm run dev
```

### Run Frontend

```bash
cd frontend
npm start
```

### Run Both (from project root)

First time, install all dependencies:
```bash
npm run install:all
```

Then start backend + frontend together:
```bash
npm start
```

Or run separately:

**Terminal 1 – Backend:**
```bash
npm run start:backend
```

**Terminal 2 – Frontend:**
```bash
npm run start:frontend
```

- **Backend API:** http://localhost:5000  
- **Frontend app:** http://localhost:3000  
- **Uploaded images:** http://localhost:5000/uploads/...

## Default Admin Account

On first backend start, a default admin account is created:

- **Email:** admin@abilitybid.com  
- **Password:** admin123  

## API Endpoints

### Auth
- `POST /api/auth/register` – Register
- `POST /api/auth/login` – Login
- `GET /api/auth/me` – Get current user (requires auth)

### Artworks
- `GET /api/artworks` – List artworks
- `GET /api/artworks/:id` – Get single artwork
- `POST /api/artworks` – Create artwork (artist)
- `PUT /api/artworks/:id` – Update artwork (artist)
- `DELETE /api/artworks/:id` – Delete artwork
- `GET /api/artworks/artist/artworks` – Artist’s artworks

### Bids
- `POST /api/bids` – Place bid
- `GET /api/bids/user` – User’s bids
- `GET /api/bids/artwork/:artworkId` – Bids for an artwork

### Admin
- `GET /api/admin/users` – All users
- `GET /api/admin/auctions` – All auctions
- `GET /api/admin/stats` – Dashboard stats
- `PUT /api/admin/verify-artist/:id` – Verify artist
- `DELETE /api/admin/artworks/:id` – Remove artwork

## User Roles

- **Artist** – Upload artworks, run auctions
- **Buyer** – Browse and bid on artworks
- **Admin** – Verify artists, manage auctions, remove listings
