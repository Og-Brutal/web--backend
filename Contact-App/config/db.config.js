import mongoose from 'mongoose'

export default async function connectDB(){
    mongoose.connect(process.env.MONGO_URL)
}