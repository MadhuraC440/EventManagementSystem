const mongoose=require('mongoose')
const dbconnect =async()=>{
try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log("MongoDB Connection Succesfull")

}catch (error){
    console.log("MongoDB not Connected\n"+error)
    process.exit(1);
}
}
module.exports=dbconnect