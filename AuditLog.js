import mongoose from 'mongoose';
const AuditLogSchema = new mongoose.Schema({ticketId:{type:mongoose.Schema.Types.ObjectId,ref:'Ticket',index:true},traceId:String,actor:{type:String,enum:['system','agent','user']},action:String,meta:Object,timestamp:{type:Date,default:()=>new Date(),index:true}},{versionKey:false});
export default mongoose.model('AuditLog', AuditLogSchema);
