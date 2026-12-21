const mongoose =  require("mongoose")

const productSchema = new mongoose.Schema({

    Name: {
        type: String,
        required:true,
        trim:true,
        unique:true
    },
    normalizedName: {
        type: String,
        select: false
    },

      Description: {
        type: String,
        required:true,
        trim:true
    },

      Price: {
        type: Number,
        required:true,
        min:0
       
    },

      Category: {
        type: String,
        required:true,
        trim:true
    },
      Quantity: {
        type: Number,
        required:true,
        min:0
       
    }
 
},   {timestamps:true}
)



module.exports =  mongoose.model("Product",productSchema)