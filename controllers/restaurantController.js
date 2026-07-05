const Listing = require('../models/listings');

const postRestaurantInfo=async(req,res)=>{

  try{
    const{restaurantId,foodItem,quantity,expiresAt}=req.body;

    const ListItem=new Listing({
      restaurantId: restaurantId,
      foodItem: foodItem,
      quantity: quantity,
      expiresAt: expiresAt
    })

    await ListItem.save();

    res.status(201).json({
      message:"Listing new item created",
      data:ListItem
    })
  }
  catch(error){
    console.error(error);
    res.status(500).json({ error: "Failed to create listing" });
  }

}

module.exports={postRestaurantInfo}
