import mongoose from 'mongoose';
const ConfigSchema = new mongoose.Schema({autoCloseEnabled:{type:Boolean,default:true},confidenceThreshold:{type:Number,default:0.78},slaHours:{type:Number,default:48}},{timestamps:true});
export default mongoose.model('Config', ConfigSchema);
