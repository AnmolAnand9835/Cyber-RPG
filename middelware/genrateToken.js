const jwt = require("jsonwebtoken");
require("dotenv").config();

module.exports = (user) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is required to sign authentication tokens.");
  }

  return jwt.sign(
    {
      userId: user._id,
      discordId: user.id,
      username: user.username,
      avatar: user.avatar
    },
    secret,
    {
      expiresIn: "7d",
    }
  );
};