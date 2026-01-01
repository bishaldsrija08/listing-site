const express = require('express');
const app = express();

// body parser middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set view engine
app.set('view engine', 'ejs');

// Dotenv config
require('dotenv').config();

// Db connection
const { dbConnection } = require('./database/connection');
const Listing = require('./models/listingsModal');
dbConnection

// Get all listings

app.get("/listing", async (req, res) => {
    const listingData = await Listing.find({})
    res.render("listings/index.ejs", { data: listingData })
})

// Get single listing details
app.get("/listing/:id", async (req, res) => {
    const listingId = req.params.id;
    const singleListing = await Listing.findById(listingId)
    res.render("listings/singleListing.ejs", { data: singleListing })

})

// create new listing form

app.post("/listing", async (req, res) => {
    const { title, price, location, description, country } = req.body;
    if (!title || !price || !location || !description || !country) {
        return res.send("All fields are required")
    }
    await Listing.create({
        title,
        price,
        location,
        description,
        country
    })
    res.redirect("/listing")
})


// get new listing form
app.get("/new-listing", (req, res) => {
    res.render("listings/new.ejs")
})

// Get edit listing form
app.get("/edit-listing/:id", async (req, res) => {
    const id = req.params.id
    const getListing = await Listing.findById(id)
    res.render("listings/edit.ejs", { data: getListing })
})

// Update listing
app.post("/update-listining/:id", async (req, res) => {
    const id = req.params.id;
    const { title, price, location, description, country, image } = req.body;
    if (!title || !price || !location || !description || !country || !image) {
        return res.send("All fields are required")
    }
    await Listing.findByIdAndUpdate(id, {
        title,
        price,
        location,
        description,
        country,
        image
    })
    res.redirect(`/listing/${id}`)
})

// delte listing

app.get("/delete-listing/:id", async (req,res)=>{
    const id = req.params.id;
    await Listing.findByIdAndDelete(id)
    res.redirect("/listing")
})









// Server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => [
    console.log(`Server is running on port ${PORT}`)
])