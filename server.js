require('dotenv').config();
const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const restaurantRouter=require('./routes/restaurantRoutes')

const app=express();

app.use(cors());
app.use(express.json());


app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Zero-Waste API is running' });
});

app.use('/restaurant',restaurantRouter)

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("Connected to MongoDB");

  app.listen(process.env.PORT,()=>{
    console.log(`The server is listening at PORT ${process.env.PORT}`);
  })
})
.catch((error)=>{
  console.log(error);
})


