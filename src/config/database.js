import mongoose from "mongoose";

class Database {
    connectMongoDB() {
        return mongoose.connect('mongodb://localhost/todo');
    }
}

export default new Database();