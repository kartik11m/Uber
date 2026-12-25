const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors');
const app = express();
const connectToDb = require('./db/db');
const userRoutes = require('./routes/user.routes');
const cookieParser = require('cookie-parser');
const captainRoutes = require('./routes/captain.routes');
const mapsRoutes = require("./routes/maps.routes");
const rideRoutes = require("./routes/ride.routes");

// Do not accept requests until MongoDB is connected and tokens can be signed.
const databaseReady = process.env.JWT_SECRET
    ? connectToDb()
    : Promise.reject(new Error('JWT_SECRET is not set. Add it to the backend environment.'));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cookieParser());

// ✅ Test route to verify body parsing
// app.post('/test', (req, res) => {
//   console.log('TEST BODY:', req.body);
//   res.json({ received: req.body });
// });

app.get('/',(req,res) =>{
    res.send('Hello world');
});

app.use('/users' , userRoutes);
app.use('/captains', captainRoutes);
app.use('/maps' , mapsRoutes);
app.use('/rides', rideRoutes);

module.exports = app;
module.exports.databaseReady = databaseReady;
