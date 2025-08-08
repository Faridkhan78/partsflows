const mongoose = require('mongoose')

dbconnect = async()=>{
    try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log(`mongodb is connected`)
   
   } catch (error) {
      console.log('error',error)
   }
}
module.exports=dbconnect

