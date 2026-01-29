const mongoose = require("mongoose");
const initData = require("./data");
const Listing = require("../listings");

const MONGO_URL = "mongodb://127.0.0.1:27017/nomadly";

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("connected to DB");

  await Listing.deleteMany({});          // clear old data
  await Listing.insertMany(initData.data); // INSERT ALL LISTINGS

  console.log("data was initialized");
  mongoose.connection.close();           // close connection
}

main().catch((err) => console.log(err));