const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        title: {
            type: String,
            required: true,
            trim: true,
            default: "New Conversation",
        },

        category: {
            type: String,
            trim: true,
            default: "General",
        },

        botType: {
            type: String,
            enum: [
                "general",
                "fitness",
                "education",
                "coding",
                "business",
            ],
            default: "general",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const Conversation = mongoose.model(
    "Conversation",
    conversationSchema
);

module.exports = Conversation;