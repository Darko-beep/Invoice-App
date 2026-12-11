const mongoose = require("mongoose");
const MONGO_URI = process.env.MONGO_URI

if (!MONGO_URI) {
    throw new Error("Please define the MONGO_URI environment variable inside .env.local");
}

mongoose.connect(MONGO_URI, {
    dbName: "finly",
    bufferCommands: false,
})
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.error("Error connecting to MongoDB:", err));