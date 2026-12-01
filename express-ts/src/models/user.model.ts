import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
        lowercase: true,
        trim: true,
    },
    passwordHash: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    }
});

const userSessionSchema = new mongoose.Schema({
    refreshTokenHash: {
        type: String,
        required: true,
    },
    userAgent: {
        type: String,
        required: true,
    },
    ip: {
        type: String,
    },
    lastSeenIp: {
        type: String,
    },
    lastSeenAt: {
        type: Date,
        default: Date.now,
    },
    expiresAt: {
        type: Date,
        required: true,
    },
    revoked: {
        type: Boolean,
        default: false
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
}, {
    timestamps: true,
});

// create a MongoDB TTL (Time-To-Live) index for automatic cleanup of expired session documents.
// i.e. Delete this document when its expiresAt date has passed.
userSessionSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);

export const user = mongoose.model("User", userSchema);
export const session = mongoose.model("Session", userSessionSchema);