import mongoose from "mongoose"

const connectDB = async () =>{
   try {
     let db= await mongoose.connect(process.env.MONGO_URI)
     console.log("✅Connected to Database")
   } catch (error) {
    console.log("Error in connecting database")
    process.exit(1)
   }
}


export default connectDB;