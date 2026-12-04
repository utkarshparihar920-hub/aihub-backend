const express = require("express");

const {
    sendMessage,
} = require("../controllers/chatController");

const {
    getConversations,
    getConversationMessages,
    deleteConversation,
    updateConversationTitle,
} = require("../controllers/conversationController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Send a message to Gemini
router.post("/send", protect, sendMessage);

// Get all conversations
router.get("/conversations", protect, getConversations);

// Get messages from a conversation
router.get(
    "/conversations/:conversationId/messages",
    protect,
    getConversationMessages
);

// Delete a conversation
router.delete(
    "/conversations/:conversationId",
    protect,
    deleteConversation
);

// Update a conversation title
router.patch(
    "/conversations/:conversationId/title",
    protect,
    updateConversationTitle
);

module.exports = router;