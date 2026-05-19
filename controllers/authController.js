const authService = require("../services/authService");

var signup = async (req, res) => {
  try {
    const result = await authService.signup(req.body);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

var login = async (req, res) => {
  try {
    const result = await authService.login(req.body);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { signup, login };
