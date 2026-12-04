# AI Chatbot - Backend

Backend API for the AI-Powered Chatbot application.

## Technology Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- CORS

## Project Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the backend root directory.

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Replace the placeholder with your actual MongoDB Atlas connection string.

### 3. Start the development server

```bash
npm run dev
```

### 4. Test the backend

Open:

http://localhost:5000

Expected response:

```json
{
  "success": true,
  "message": "AI Chatbot Backend is running successfully!"
}
```