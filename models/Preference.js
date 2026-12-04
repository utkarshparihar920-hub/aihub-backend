const mongoose = require("mongoose");

const preferenceSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },

        chatbotName: {
            type: String,
            default: "AI Assistant",
            trim: true,
        },

        theme: {
            type: String,
            enum: ["light", "dark", "system"],
            default: "system",
        },
    },
    {
        timestamps: true,
    }
);

const Preference = mongoose.model(
    "Preference",
    preferenceSchema
);

module.exports = Preference;