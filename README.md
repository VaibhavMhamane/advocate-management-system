# ⚖️ Advocate Management System

A full-stack **Legal Practice Management System** built with:
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MySQL + Sequelize ORM
- **SMS API**: Twilio
- **Email API**: Nodemailer + Gmail SMTP

---

## 🚀 Setup Instructions

### 1. Database Setup
```bash
# Open MySQL and run:
mysql -u root -p < database/schema.sql
```

### 2. Backend Setup
```bash
cd backend

# Edit .env with your credentials:
# - DB_PASSWORD (your MySQL password)
# - GMAIL_USER + GMAIL_APP_PASSWORD
# - TWILIO_ACCOUNT_SID + TWILIO_AUTH_TOKEN + TWILIO_PHONE_NUMBER

npm run dev
# Server runs on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

### 4. Default Login
```
Email:    admin@advocate.com
Password: password
```

---

## 📱 SMS API (Twilio) Setup
1. Sign up at https://twilio.com
2. Get Account SID, Auth Token, Phone Number
3. Add to `backend/.env`

## 📧 Gmail API (Nodemailer) Setup
1. Enable 2-Factor Authentication on your Gmail
2. Go to Google Account → Security → App Passwords
3. Generate App Password → copy it
4. Add to `backend/.env` as `GMAIL_APP_PASSWORD`

---

## 📂 Project Structure
```
Advocate/
├── frontend/       # React + Vite + Tailwind
├── backend/        # Node.js + Express
│   ├── src/
│   │   ├── models/        # Sequelize models
│   │   ├── controllers/   # Business logic
│   │   ├── routes/        # API routes
│   │   ├── services/      # SMS & Email services
│   │   └── middleware/    # Auth middleware
│   └── app.js
├── database/
│   └── schema.sql  # MySQL schema
└── README.md
```

---

## 🔑 API Endpoints
| Module | Endpoint |
|---|---|
| Auth | `POST /api/auth/login` |
| Dashboard | `GET /api/dashboard/stats` |
| Clients | `GET/POST/PUT/DELETE /api/clients` |
| Cases | `GET/POST/PUT/DELETE /api/cases` |
| Courts | `GET/POST/PUT/DELETE /api/courts` |
| Appointments | `GET/POST/PUT/DELETE /api/appointments` |
| Tasks | `GET/POST/PUT/DELETE /api/tasks` |
| Todos | `GET/POST /api/todos`, `PUT /api/todos/:id/toggle` |
| Leaves | `GET/POST /api/leaves`, `PUT /api/leaves/:id/status` |
| HR | `GET/PUT /api/hr` |
| Contacts | `GET/POST/PUT/DELETE /api/contacts` |
| Hearings | `GET/POST/PUT/DELETE /api/hearings` |
