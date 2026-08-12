const jwt = require("jsonwebtoken");

verifyToken = (req, res, next) => {
  let token = req.headers["authorization"];

  if (!token) {
    return res.status(403).send({ message: "No se proporcionó ningún token." });
  }

  if (token.startsWith("Bearer ")) {
    token = token.slice(7);
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res
        .status(401)
        .send({ message: "No autorizado, token inválido o expirado." });
    }
    req.userId = decoded.id;
    next();
  });
};

module.exports = { verifyToken };
