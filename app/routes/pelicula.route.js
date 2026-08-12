module.exports = (app) => {
  const peliculas = require("../controllers/pelicula.controller.js");
  const { verifyToken } = require("../middlewares/authJwt.js");
  var router = require("express").Router();

  router.post("/create/", verifyToken, peliculas.create);
  router.get("/", peliculas.findAll);
  router.get("/:id", peliculas.findOne);
  router.put("/update/:id", peliculas.update);
  router.delete("/delete/:id", peliculas.delete);

  app.use("/api/peliculas", router);
};
