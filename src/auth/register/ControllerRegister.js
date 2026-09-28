const Post = require("./ServiceRegister");

//this route is here to create every new user the system
function Register(req, res) {
  return Post(req, res);
}

module.exports = Register;
