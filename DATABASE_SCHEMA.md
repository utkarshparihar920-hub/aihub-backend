# AI Chatbot - Database Schema Plan

We will use MongoDB Atlas with Mongoose.

## 1. Users Collection

Stores registered user information.

- name
- email
- password (hashed)
- createdAt
- updatedAt

## 2. Conversations Collection

Stores users' chat sessions.

- userId (reference to Users)
- title
- category
- createdAt
- updatedAt

## 3. Messages Collection

Stores messages sent by users and AI responses.

- conversationId (reference to Conversations)
- userId (reference to Users)
- role (user or assistant)
- content
- createdAt

## 4. Preferences Collection

Stores user personalization settings.

- userId (reference to Users)
- theme (light or dark)
- chatbotName
- createdAt
- updatedAt

## 5. Feedback Collection

Stores ratings and feedback on AI responses.

- userId (reference to Users)
- messageId (reference to Messages)
- rating
- comment
- createdAt

## Relationships

- One user can have multiple conversations.
- One conversation can have multiple messages.
- One user can have one preferences document.
- Users can submit feedback on AI responses.

Note: These are planned fields. Actual Mongoose schemas will be implemented on Day 2.