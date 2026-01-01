const mongoose = require('mongoose');

async function dbConnection(){
    await mongoose.connect(process.env.MONGODB_URL)
}

dbConnection().then(()=>{
    console.log("Database connected successfully")
}).catch((err)=>{
    console.log("Database connection failed", err)
})

module.exports = dbConnection