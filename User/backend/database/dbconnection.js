import mongoose from "mongoose";
export const dbconnection = ()=>{
    mongoose
    .connect(process.env.MONGO_URI,{dbName: "EVENT_MANAGEMENT_SYSTEM"}
    )
    .then( ()=>{
        console.log("connected to database");
    } )
    .catch((err)=>{
        console.log("error occured",err);
    });
};