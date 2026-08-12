module.exports = (sequelize, Sequelize) => {
  const Usuario = sequelize.define("usuario", {
    username: {
      type: Sequelize.STRING,
      unique: true,
    },
    password: {
      type: Sequelize.STRING,
    },
  });
  return Usuario;
};
