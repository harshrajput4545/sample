import mongoose from 'mongoose'
const productschema=new mongoose.Schema({
    name:String,
    price:Number

})
export default mongoose.model("model",productschema)