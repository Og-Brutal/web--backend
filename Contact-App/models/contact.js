import mongoose  from 'mongoose';
import mongoosePaginate from "mongoose-paginate-v2"

const contactSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: String,
    email: {
        type: String,
        unique: true
    },
    phone: String,
    address:String
});
contactSchema.plugin(mongoosePaginate)
export default mongoose.model("contacts",contactSchema)


