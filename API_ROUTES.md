# AI Chatbot - API Routes Plan

## 1. Authentication Routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get logged-in user profile |

## 2. Conversation Routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/conversations | Create a conversation |
| GET | /api/conversations | Get user's conversations |
| GET | /api/conversations/:id | Get a specific conversation |
| DELETE | /api/conversations/:id | Delete a conversation |

## 3. Message Routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/messages | Send a message to the AI |
| GET | /api/messages/:conversationId | Get conversation messages |

## 4. User Preferences Routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/preferences | Get user preferences |
| PUT | /api/preferences | Update user preferences |

## 5. Feedback Routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/feedback | Submit response feedback |

## 6. Admin Routes (Optional)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/admin/analytics | Get chatbot analytics |