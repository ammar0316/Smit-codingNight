const mongoose = require("mongoose")
const dbConnection = ()=>{
    mongoose.connect("mongodb://localhost:27017/HeathMate")
    console.log("mongodb connected successfully!")
}
module.exports = dbConnection