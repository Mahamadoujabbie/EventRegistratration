
// this file is not a function of class base file, the the routing file

const express = require("express");
const router = express.Router();
const Login = require("../auth/login/ControllerLogin");
const Register = require("../auth/register/ControllerRegister");
const EventController = require("../events/EventController");
const authenticateToken = require("../middlewares/authenticate");
const admin = require("../middlewares/adminAccess");

router.post("/login", Login);
router.post("/register", Register);
router.post("/addevent", authenticateToken, EventController.Add);
router.get("/getevent", authenticateToken, EventController.Get);
router.put("/cancel", authenticateToken, EventController.Cancel);
router.get("/users", admin, EventController.users);

module.exports = router;
