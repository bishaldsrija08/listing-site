const mongoose = require('mongoose');
const initData = require("../init/data")
const Listing = require('../models/listingsModal');

async function dbConnection() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wonderlustDB")
}

dbConnection().then(() => {
    console.log("Database connected successfully")
}).catch((err) => {
    console.log("Database connection failed", err)
})

const initDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data)
    console.log("Database initialized with data")
}

initDB()