const mongoose=require('mongoose');

const listingSchema =new mongoose.Schema({
  restaurantId:{
    type:String,
    required:true,
    trim:true
  },
  foodItem:{
    type:String,
    required:true,
    trim:true
  },
  quantity:{
    type:Number,
    required:true,
    min:0
  },
  originalPrice: { 
    type: Number,
     required: true, 
     min: 0 
    },
  discountPrice: { type: Number
    , required: true
    , min: 0 
  },
  expiresAt:{
    type:Date,
    required:true,
    expires:0
  }},
  {
    timestamps:true

})

module.exports=mongoose.model('Listing',listingSchema);