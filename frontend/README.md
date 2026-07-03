# DTube - Full Stack Video Sharing Platform

DTube is a full-stack video sharing web application inspired by YouTube. Users can create an account, upload videos, watch content, interact through likes and comments, subscribe to channels, and manage their profiles. The application also includes an Admin Dashboard for platform management.

---

## Features

### User Authentication
- User Registration
- Secure Login using JWT Authentication
- Email Verification
- Forgot Password
- Password Reset

### Video Management
- Upload videos
- Upload custom thumbnails
- Watch videos
- Video view counting
- Like and Dislike videos
- Search videos
- Browse latest uploads

### User Features
- User Profiles
- Personal Channel
- Subscribe / Unsubscribe to channels
- View subscribed channels
- Comment on videos

### Admin Dashboard
- Dashboard statistics
- Manage users
- Manage videos
- Manage comments
- Delete inappropriate content

---

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Axios
- React Toastify
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Nodemailer

### Cloud Services
- MongoDB Atlas
- Cloudinary

---

## Project Structure

```
DTube
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/sunivedha/DTube.git
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Future Improvements

- Video recommendations
- Playlist support
- Watch History
- Notifications
- Live Streaming
- Dark Mode
- Video Analytics


---

## Author

**Nivedha**

Full Stack MERN Project
