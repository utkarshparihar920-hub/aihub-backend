const mongoose = require("mongoose");

const Conversation = require("../models/Conversation");
const Message = require("../models/Message");

// 1. Get all conversations of the logged-in user
const getConversations = async (req, res) => {
    try {
        const conversations = await Conversation.find({
            userId: req.user.id,
        }).sort({ updatedAt: -1 });

        return res.status(200).json({
            success: true,
            count: conversations.length,
            conversations,
        });
    } catch (error) {
        console.error("Get conversations error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch conversations",
        });
    }
};

// 2. Get messages from a particular conversation
const getConversationMessages = async (req, res) => {
    try {
        const { conversationId } = req.params;

        if (!mongoose.isValidObjectId(conversationId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid conversation ID",
            });
        }

        const conversation = await Conversation.findOne({
            _id: conversationId,
            userId: req.user.id,
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: "Conversation not found",
            });
        }

        const messages = await Message.find({
            conversationId,
            userId: req.user.id,
        }).sort({ createdAt: 1 });

        return res.status(200).json({
            success: true,
            conversation,
            count: messages.length,
            messages,
        });
    } catch (error) {
        console.error("Get messages error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch conversation messages",
        });
    }
};

// 3. Delete a conversation and its messages
const deleteConversation = async (req, res) => {
    try {
        const { conversationId } = req.params;

        if (!mongoose.isValidObjectId(conversationId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid conversation ID",
            });
        }

        const conversation = await Conversation.findOne({
            _id: conversationId,
            userId: req.user.id,
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: "Conversation not found",
            });
        }

        await Message.deleteMany({
            conversationId,
            userId: req.user.id,
        });

        await Conversation.deleteOne({
            _id: conversationId,
            userId: req.user.id,
        });

        return res.status(200).json({
            success: true,
            message: "Conversation deleted successfully",
        });
    } catch (error) {
        console.error("Delete conversation error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete conversation",
        });
    }
};

// 4. Update a conversation title
const updateConversationTitle = async (req, res) => {
    try {
        const { conversationId } = req.params;
        const { title } = req.body;

        if (!mongoose.isValidObjectId(conversationId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid conversation ID",
            });
        }

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid conversation title",
            });
        }

        const conversation = await Conversation.findOneAndUpdate(
            {
                _id: conversationId,
                userId: req.user.id,
            },
            {
                title: title.trim().slice(0, 100),
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: "Conversation not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Conversation title updated successfully",
            conversation,
        });
    } catch (error) {
        console.error("Update conversation title error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to update conversation title",
        });
    }
};

module.exports = {
    getConversations,
    getConversationMessages,
    deleteConversation,
    updateConversationTitle,
};