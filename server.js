require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const path = require("path");
const fs = require("fs");
const app = express();

connectDB();

// Ensure uploads directory exists
const isVercel = process.env.VERCEL || process.env.NODE_ENV === 'production';
const uploadsDir = isVercel ? '/tmp' : "./uploads";
try {
    if (!fs.existsSync(uploadsDir)) {
        console.log("ATTEMPTING TO CREATE UPLOADS DIRECTORY AT:", path.resolve(uploadsDir));
        fs.mkdirSync(uploadsDir, { recursive: true });
        console.log("SUCCESSFULLY CREATED UPLOADS DIRECTORY.");
    } else {
        console.log("UPLOADS DIRECTORY ALREADY EXISTS.");
    }
    // Final check to see if we can write to it
    fs.accessSync(uploadsDir, fs.constants.W_OK);
    console.log("STORAGE DIRECTORY IS WRITABLE.");
} catch (err) {
    console.error("CRITICAL ERROR WITH UPLOADS DIRECTORY:", err);
}

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.resolve(uploadsDir)));

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("UNHANDLED SERVER ERROR:", err.stack);
    res.status(500).json({ message: "Internal Server Error", error: err.message });
});

// Register all routes
app.use("/users", require("./routes/user"));
app.use("/instructors", require("./routes/instructor"));
app.use("/admin", require("./routes/admin"));
app.use("/forums", require("./routes/forum"));

app.get("/", (req, res) => {
    res.send("Server is running on Vercel!");
});

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;