import mongoose from 'mongoose';
const TicketSchema = new mongoose.Schema({title:String,description:String,category:{type:String,enum:['billing','tech','shipping','other'],default:'other'},status:{type:String,enum:['open','triaged','waiting_human','resolved','closed'],default:'open',index:true},createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'User',index:true},assignee:{type:mongoose.Schema.Types.ObjectId,ref:'User'},agentSuggestionId:{type:mongoose.Schema.Types.ObjectId,ref:'AgentSuggestion'}},{timestamps:true});
export default mongoose.model('Ticket', TicketSchema);
