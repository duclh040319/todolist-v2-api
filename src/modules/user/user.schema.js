import mongoose, { Schema } from "mongoose";

/**@type {Schema<import('../../types/User.js').User>} */
const userSchema = new Schema({
    username: {
        type: String,
        unique: true,
        maxLength: 12,
        minLength: 1,
        required: true
    },
    password: {
        type: String,
        minLength: 6,
        maxLength: 255,
        required: true
    }
}, {
    timestamps: true
});

/**@type {import('mongoose').Model<import('../../types/User.js').User>} */
const user = mongoose.model("User", userSchema);

export default user;