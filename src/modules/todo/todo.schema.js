import mongoose, { Schema } from "mongoose";

const todoSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true // Added to clean up whitespace
    },
    complete: {
        type: Boolean,
        default: false
    },
    userId: {
        type: Schema.Types.ObjectId, // Fixed: Use ObjectId for refs
        ref: "User",
        required: true
    }
}, {
    timestamps: true
});

const Todo = mongoose.model("Todo", todoSchema);
export default Todo;