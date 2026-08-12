const db = require("../models");
const Usuario = db.usuarios;
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    if (!req.body.username || !req.body.password) {
      return res
        .status(400)
        .send({ message: "Usuario y contraseña son requeridos." });
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 8);

    const usuario = await Usuario.create({
      username: req.body.username,
      password: hashedPassword,
    });

    res
      .status(201)
      .send({ message: "Usuario creado correctamente.", id: usuario.id });
  } catch (err) {
    res
      .status(500)
      .send({ message: err.message || "Error al crear el usuario." });
  }
};

exports.login = async (req, res) => {
  try {
    const usuario = await Usuario.findOne({
      where: { username: req.body.username },
    });

    if (!usuario) {
      return res.status(404).send({ message: "Usuario no encontrado." });
    }

    const passwordValida = bcrypt.compareSync(
      req.body.password,
      usuario.password,
    );

    if (!passwordValida) {
      return res.status(401).send({ message: "Contraseña incorrecta." });
    }

    const token = jwt.sign(
      { id: usuario.id, username: usuario.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );

    res.status(200).send({
      id: usuario.id,
      username: usuario.username,
      accessToken: token,
    });
  } catch (err) {
    res
      .status(500)
      .send({ message: err.message || "Error al iniciar sesión." });
  }
};
