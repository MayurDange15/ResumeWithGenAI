const express = require("express");
const cookieParser = require("cookie-parser");

// Require all the routes here
const authRouter = require("./routes/auth.routes");

const app = express();

app.use(express.json());
app.use(cookieParser());

// Using all the routes here
app.use("/api/auth", authRouter);

module.exports = app;
