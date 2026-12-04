const Conversation = require("../models/Conversation");
const Message = require("../models/Message");
const generateAIResponse = require("../services/openaiService");

const allowedBotTypes = [
    "general",
    "fitness",
    "education",
    "coding",
    "business",
];

// Send a message to the selected AI assistant
const sendMessage = async (req, res) => {
    try {
        const { message, conversationId, botType = "general" } = req.body;
        const userId = req.user.id;

        // Validate message
        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid message",
            });
        }

        // Validate assistant type
        if (
            typeof botType !== "string" ||
            !allowedBotTypes.includes(botType)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid AI assistant type",
            });
        }

        let conversation;

        // Find an existing conversation or create a new one
        if (conversationId) {
            conversation = await Conversation.findOne({
                _id: conversationId,
                userId,
            });

            if (!conversation) {
                return res.status(404).json({
                    success: false,
                    message: "Conversation not found",
                });
            }

            // Prevent switching assistants within an existing conversation
            if (conversation.botType !== botType) {
                return res.status(400).json({
                    success: false,
                    message: "This conversation belongs to another AI assistant",
                });
            }
        } else {
            conversation = await Conversation.create({
                userId,
                title: message.trim().slice(0, 50),
                botType,
                category: botType,
            });
        }

        // Save user's message
        const userMessage = await Message.create({
            conversationId: conversation._id,
            userId,
            role: "user",
            content: message.trim(),
        });

        // Update conversation activity timestamp
        conversation.updatedAt = new Date();
        await conversation.save();

        // Generate response using selected assistant instructions
        const aiResponse = await generateAIResponse(
            message.trim(),
            botType
        );

        if (!aiResponse) {
            throw new Error("Empty response received from AI");
        }

        // Save AI response
        const assistantMessage = await Message.create({
            conversationId: conversation._id,
            userId,
            role: "assistant",
            content: aiResponse,
        });

        return res.status(200).json({
            success: true,
            conversationId: conversation._id,
            botType: conversation.botType,
            userMessage,
            assistantMessage,
        });

    } catch (error) {
        console.error("Chat controller error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to process your message",
        });
    }
};

module.exports = {
    sendMessage,
};