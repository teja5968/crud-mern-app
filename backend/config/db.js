const mongoose = require("mongoose")


const connectToDB =  async() => {

    try {

        await mongoose.connect(process.env.MONGO_URI)
        console.log("mongodb connected successfully")
    }

    catch(error){
        process.exit(1)
    }
}

module.exports = connectToDB;
