const Listing = require('../models/listings');

const postRestaurantInfo = async (req, res) => {
  try {
   
    const { restaurantId, foodItem, quantity, expiresAt, originalPrice, discountPrice } = req.body;

   
    const ListItem = new Listing({
      restaurantId: restaurantId,
      foodItem: foodItem,
      quantity: quantity,
      originalPrice: originalPrice,
      discountPrice: discountPrice,
      expiresAt: expiresAt
    });

    await ListItem.save();

    
    const io = req.app.get('io');
    if (io) {
        io.emit('newListingAdded', {
            message: "A new discounted meal is available!",
            data: ListItem
        });
    }

    res.status(201).json({
      message: "New discounted listing created successfully",
      data: ListItem
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create listing" });
  }
}

const getAvailableListings=async (req,res)=>{
  try{
    const availableFood=await Listing.find({quantity:{$gt:0}}).sort({expiresAt:1});
    res.status(200).json({
      message: "Available listings fetched successfully",
      count: availableFood.length,
      data: availableFood
    })
  }
  catch (error) {
    console.error("Error fetching listings:", error);
    res.status(500).json({ error: "Failed to fetch listings" });
}
}

const claimListing=async(req,res)=>{
  try
  {
    const { id } = req.params
    const updated=await Listing.findOneAndUpdate({_id:id,quantity:{$gt:0}},{$inc:{quantity:-1}},{new:true});

    if(!updated){
      return res.status(400).json({ 
        error: "Sorry, this item has already been claimed or does not exist." 
      });
    }
    const io = req.app.get('io');
    
    // 2. Emit an event named 'listingClaimed' to EVERYONE connected
    io.emit('listingClaimed', {
      message: "An item was just claimed!",
      listingId: updated._id,
      newQuantity: updated.quantity
    });

    return res.status(200).json({
      message: "Item claimed successfully!",
      data: updated
    })
  }
  
  catch (error) {
    console.error("Error claiming listing:", error);
    res.status(500).json({ error: "Failed to claim listing." });
  }
}

module.exports={postRestaurantInfo,getAvailableListings,claimListing};
