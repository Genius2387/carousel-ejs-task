const mongoose = require("mongoose");
const connection = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://geniuswaghamare_db_user:gvw505050@cluster0.2onjqwi.mongodb.net/",
    );
    console.log("Database connected successfully!");
    console.log(mongoose.connection.readyState);
  } catch (error) {
    console.log("Database connection failed", error);
    console.log(mongoose.connection.readyState);
  }
};
connection();

module.exports = connection;
