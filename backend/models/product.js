import mongoose from 'mongoose';

const productSchema = mongoose.Schema({
    name : {type: String, required : true},
    sku : {type: String, required: true, unique: true},
    category: {type:String},
    quantity: {type: Number,required:true },
    price: {type:Number,required:true},
    description:{type:String},
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    }
}, {timestamps:true});

export default mongoose.model('Product', productSchema);