import app from "./app.js";
import database from "./config/database.js";

const PORT = 8080;

database.connectMongoDB()
    .then(() => app.listen(PORT, () => {
        console.log(`Server running at  http://localhost:${PORT}`);
    }))
    .catch(error => {
        console.log(error);
    });
