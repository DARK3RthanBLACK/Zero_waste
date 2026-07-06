const express = require('express');
const { postRestaurantInfo, getAvailableListings, claimListing } = require('../controllers/restaurantController');

const { protectRoute } = require('../middleware/authMiddleware');

const { listingRules, validate } = require('../middleware/listingValidator');

const restaurantRouter = express.Router();

restaurantRouter.post("/listings", protectRoute, listingRules, validate, postRestaurantInfo);

restaurantRouter.post("/listings",protectRoute, postRestaurantInfo);
restaurantRouter.get("/listings", getAvailableListings);
restaurantRouter.put('/listings/:id/claim',protectRoute, claimListing);

module.exports = restaurantRouter;