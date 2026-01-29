console.log("RUNNING THISNAPP.JS FILE");
console.log("DIRNAME =", __dirname);
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const Listing = require("./models/listings.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// -------------------- DB --------------------
async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("connected to DB");
}
main().catch(err => console.log(err));

// -------------------- VIEW ENGINE --------------------
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// -------------------- MIDDLEWARE --------------------
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// 🔴 ONLY THIS STATIC LINE (ABSOLUTE PATH)
const publicPath = path.join(__dirname, "public");
console.log("Serving static from:", publicPath);
app.use(express.static(publicPath));

// -------------------- ROUTES --------------------
app.get("/", (req, res) => {
  res.send("Hi, I am root");
});

// Index
app.get("/listings", async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
});

// New
app.get("/listings/new", (req, res) => {
  res.render("listings/new.ejs");
});

// Show
app.get("/listings/:id", async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/show.ejs", { listing });
});

// Create
app.post("/listings", async (req, res) => {
  const newListing = new Listing(req.body.listing);
  await newListing.save();
  res.redirect("/listings");
});

// Edit
app.get("/listings/:id/edit", async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs", { listing });
});

// Update
app.put("/listings/:id", async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  res.redirect(`/listings/${id}`);
});

// Delete
app.delete("/listings/:id", async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  res.redirect("/listings");
});

// -------------------- SERVER --------------------
app.listen(8080, () => {
  console.log("server is listening to port 8080");
});