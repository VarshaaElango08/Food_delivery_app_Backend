import mongoose from "mongoose";

export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://varshaae:Deva2007@cluster0.dslji.mongodb.net/food-del').then(()=>console.log("DB Connected"))
}