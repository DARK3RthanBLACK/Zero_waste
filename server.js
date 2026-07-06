require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http'); 
const { Server } = require('socket.io');

const restaurantRouter = require('./routes/restaurantRoutes');
const authRouter = require('./routes/authRoutes');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST", "PUT"]
  }
});

app.set('io', io);


io.on('connection', (socket) => {
  console.log(`New Client Connected: ${socket.id}`);
  
  socket.on('disconnect', () => {
    console.log(`Client Disconnected: ${socket.id}`);
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Zero-Waste API is running' });
});

app.use('/restaurant', restaurantRouter);

app.use('/auth', authRouter);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    server.listen(process.env.PORT, () => {
      console.log(`Server & WebSockets listening on PORT ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });