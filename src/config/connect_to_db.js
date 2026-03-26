const sequelize = require("./db");

async function connectToDb() {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");
  } catch (err) {
    console.log(`error ${err}`);
  }
}

module.exports = connectToDb;
