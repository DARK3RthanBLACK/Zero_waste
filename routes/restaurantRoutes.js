const express = require('express');
const { postRestaurantInfo, getAvailableListings, claimListing } = require('../controllers/restaurantController');

const { protectRoute } = require('../middleware/authMiddleware');

const restaurantRouter = express.Router();

restaurantRouter.post("/listings",protectRoute, postRestaurantInfo);
restaurantRouter.get("/listings", getAvailableListings);
restaurantRouter.put('/listings/:id/claim',protectRoute, claimListing);

module.exports = restaurantRouter;