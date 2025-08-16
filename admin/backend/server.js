const express = require('express');
const mongoose = require('mongoose'); 
const dbconnect = require('./config/db');
const cors=require('cors')
const path = require("path");
const app = express();
const imageRoutes = require("./routes/imageRoutes");
const eventRoutes = require('./routes/eventRoutes');
const User=require('./models/Users');
app.use(cors())

app.use(express.json()); 
require('dotenv').config()
dbconnect()
app.use('/events', eventRoutes); 
app.use("/api/images", imageRoutes);
app.use("/uploads", express.static("uploads"))
app.use("/api", require("./routes/uploadRoutes"))
app.use('/tickets',require('./routes/ticketRoutes'))
console.log(mongoose.modelNames())
app.listen(process.env.PORT, () => {
    console.log(`Server is running on ${process.env.PORT}`);
});
