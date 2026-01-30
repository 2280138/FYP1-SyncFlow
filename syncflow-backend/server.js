const dotenv = require("dotenv");
const app = require("./app");
const connectDB = require("./config/db");

/* -------------------- LOAD ENV -------------------- */
dotenv.config();

/* -------------------- DATABASE CONNECTION -------------------- */
connectDB();

/* -------------------- START SERVER -------------------- */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SyncFlow server running on port ${PORT}`);
});
