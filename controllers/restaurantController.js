const Listing = require('../models/listings');

// 1. CREATE LISTING WITH LOCATION
const postRestaurantInfo = async (req, res) => {
  try {
    const { restaurantId, foodItem, quantity, expiresAt, originalPrice, discountPrice, longitude, latitude } = req.body;

    const ListItem = new Listing({
      restaurantId,
      foodItem,
      quantity,
      originalPrice,
      discountPrice,
      expiresAt,
      // Format as GeoJSON Point
      location: {
        type: "Point",
        coordinates: [parseFloat(longitude), parseFloat(latitude)]
      }
    });

    await ListItem.save();

    const io = req.app.get('io');
    if (io) {
        io.emit('newListingAdded', { message: "New food nearby!", data: ListItem });
    }

    res.status(201).json({ message: "Listing created successfully", data: ListItem });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create listing" });
  }
};

// 2. FETCH LISTINGS WITH RADIUS FILTER
const getAvailableListings = async (req, res) => {
  try {
    const { lng, lat, radius } = req.query;
    let query = { quantity: { $gt: 0 } };

    // If the client passes coordinates, apply the location filter
    if (lng && lat) {
      // Default radius to 5km if not specified
      const maxDistanceInMeters = radius ? parseFloat(radius) * 1000 : 5000; 

      query.location = {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: maxDistanceInMeters // Distance in meters
        }
      };
    }

    // $near automatically sorts items from closest to furthest!
    const availableFood = await Listing.find(query);
    
    res.status(200).json({
      message: "Listings fetched successfully",
      count: availableFood.length,
      data: availableFood
    });
  } catch (error) {
    console.error("Error fetching listings:", error);
    res.status(500).json({ error: "Failed to fetch listings" });
  }
};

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
