const dotenv = require("dotenv");
dotenv.config();

const env = {
  PORT: process.env.PORT || 3002,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET || "your_super_secret_jwt_key_here",
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || "your_super_refresh_secret_here",
  ACCESS_TOKEN_EXPIRES_IN: "15m",
  REFRESH_TOKEN_EXPIRES_IN: "30d",
};

module.exports = { env };
