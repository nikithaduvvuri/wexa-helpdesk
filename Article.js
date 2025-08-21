import mongoose from 'mongoose';
const ArticleSchema = new mongoose.Schema({title:String,body:String,tags:[String],status:{type:String,enum:['draft','published'],default:'published',index:true}},{timestamps:true});
export default mongoose.model('Article', ArticleSchema);
