# Notification App Assessment

## Overview

This project is a full-stack Notification Application developed as part of the assessment.

The application fetches notifications from the provided evaluation API, displays them in a clean UI using Material UI, filters priority notifications, and integrates the required custom logging middleware.

---

# Tech Stack

## Frontend
- React
- Vite
- Material UI
- Axios

## Backend
- Node.js
- Express.js
- Axios
- CORS
- dotenv

## Logging Middleware
- Custom reusable logging middleware integrated with backend APIs.

---

# Features

- Fetch all notifications from evaluation API
- Display notifications using Material UI cards
- Priority notifications page
- Backend proxy server implementation
- Logging middleware integration
- Error handling
- Clean UI and routing

---

# Project Structure

```plaintext
22MIC7082/
│
├── logging_middleware/
│   ├── logger.js
│   └── package.json
│
├── notification_app_be/
│   ├── server.js
│   └── package.json
│
├── notification_app_fe/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# Frontend Setup

```bash
cd notification_app_fe
npm install
npm run dev
```

Frontend runs on:

```plaintext
http://localhost:3000
```

---

# Backend Setup

```bash
cd notification_app_be
npm install
node server.js
```

Backend runs on:

```plaintext
http://localhost:5000
```

---

# Environment Variables

## notification_app_be/.env

```env
TOKEN=YOUR_ACCESS_TOKEN
```

---

# API Used

```plaintext
http://4.224.186.213/evaluation-service/notifications
```

---

# Screenshots

## All Notifications Page

![All Notifications](screenshots/all_notifications.png)

---

## Priority Notifications Page

![Priority Notifications](screenshots/priority_notifications.png)

---

## Logging Middleware Working

![Logging Middleware](screenshots/log_sent.png)

---

# Logging Middleware

The backend integrates a custom logging middleware that sends logs to the evaluation logging API.

Example:

```javascript
await Log(
  "backend",
  "info",
  "handler",
  "Notifications fetched successfully"
);
```

---

# Author

Prabjot Singh

GitHub: https://github.com/prabjotsingh1510
