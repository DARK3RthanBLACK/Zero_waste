const express=require('express');

const { postRestaurantInfo } = require('../controllers/restaurantController');


const restaurantRouter=express.Router();

restaurantRouter.post("/listings",postRestaurantInfo);

module.exports=restaurantRouter;