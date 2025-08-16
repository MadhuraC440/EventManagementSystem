const express = require('express');
const dbconnect = require('./config/db');
const cors=require('cors')
 const app=express()


 app.use(cors())
 app.use(express.json())
 require('dotenv').config()
 dbconnect()
 app.use('/auth',require('./routes/authRoutes'))
app.listen(process.env.PORT,()=>{
    console.log("server listening at port "+`${process.env.PORT}`)
   
}

);