# Caring Hands

Caring Hands is a community donation platform that connects donors with recipients in need. It helps reduce waste by making it simple to share food, clothes, and shoes through a clean web interface with role-based access.

## Preview

![Preview 1](preview1.png)

![Preview 2](preview2.png)

![Preview 3](preview3.png)

![Preview 4](preview4.png)

![Preview 5](preview5.png)

## Features

- Role-based authentication for donors and recipients
- Donor dashboard for posting and managing shared items
- Recipient dashboard for browsing, filtering, and claiming available items
- Image upload support for donation listings
- MongoDB-backed data storage with Mongoose models
- Pug-based server-rendered views

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Pug
- Multer

## Getting Started

### Prerequisites

- Node.js
- MongoDB running locally or a valid MongoDB connection string

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root with:

```env
DATABASE=mongodb://localhost:27017/Caring_Hands
```

### Run the App

```bash
npm start
```

The app runs on `http://localhost:5000` by default.

## Project Structure

```text
CaringHands/
|-- app.js
|-- models/
|-- routes/
|-- views/
|-- public/
|-- uploads/
`-- middleware/
```

## Core Flow

1. Users sign up as either a donor or a recipient.
2. Donors post items with details and optional images.
3. Recipients browse available items and claim what they need.
4. Donors can track item status from their dashboard.

## Notes

- Uploaded images are served from the `uploads/` directory.
- Authentication is handled with `passport-local-mongoose`.
- The current start script uses `nodemon` for development.
