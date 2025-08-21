import mongoose from 'mongoose';
const AgentSuggestionSchema = new mongoose.Schema({ticketId:{type:mongoose.Schema.Types.ObjectId,ref:'Ticket',index:true},predictedCategory:{type:String,enum:['billing','tech','shipping','other'],default:'other'},articleIds:[{type:mongoose.Schema.Types.ObjectId,ref:'Article'}],draftReply:String,confidence:Number,autoClosed:Boolean,modelInfo:{provider:String,model:String,promptVersion:String,latencyMs:Number}},{timestamps:{createdAt:'createdAt',updatedAt:false}});
export default mongoose.model('AgentSuggestion', AgentSuggestionSchema);
