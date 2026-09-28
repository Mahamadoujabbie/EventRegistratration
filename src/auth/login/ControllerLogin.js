const Post = require("./ServiceLogin");
//login controller
function Login(req, res) {
  return Post(req, res);
}

module.exports = Login;
