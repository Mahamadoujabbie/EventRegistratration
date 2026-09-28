const express = require("express");
const cors = require("cors");
const userRouter = require("./src/routers/user.router");
require("dotenv").config();
const EventTable = require("./src/events/Event");
const UserTable = require("./src/auth/register/Users");

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());
app.use(cors());
app.use(userRouter);
UserTable();
EventTable();

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}...`);
});

module.exports = app;
