const mongoose = require("mongoose");

require("dotenv").config();

async function connectDatabase() {
  await mongoose
    .connect(process.env.MONGODB_URI, {
      dbName: "todos",
    })
    .then(() => console.log("Database connected successfully"))
    .catch((error) => console.log(error));
}

module.exports = connectDatabase;
