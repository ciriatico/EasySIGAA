const crypto = require("crypto");

// Sem JWT_SECRET no ambiente, gera uma chave aleatória (os logins expiram ao reiniciar)
module.exports = {
  jwtSecret: process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex"),
  mongoUri: process.env.MONGO_URI || "mongodb://mongodb:27017/easysigaa",
  fastapiUrl: process.env.FASTAPI_URL || "http://fastapi:8000",
};
