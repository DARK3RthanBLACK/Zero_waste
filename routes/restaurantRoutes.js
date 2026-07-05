const express = require('express');
const { postRestaurantInfo, getAvailableListings, claimListing } = require('../controllers/restaurantController');

const restaurantRouter = express.Router();

restaurantRouter.post("/listings", postRestaurantInfo);
restaurantRouter.get("/listings", getAvailableListings);
restaurantRouter.put('/listings/:id/claim', claimListing);

module.exports = restaurantRouter;