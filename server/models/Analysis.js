import mongoose from "mongoose";
const analysisSchema = new mongoose.Schema({
  userId:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
  score:{type:Number,required:true,min:0,max:100},
  strengthLevel:{type:String,required:true,enum:["Very Weak","Weak","Moderate","Strong","Very Strong"]},
  passwordLength:{type:Number,required:true,min:0,max:1000},
  hasUppercase:{type:Boolean,default:false},
  hasLowercase:{type:Boolean,default:false},
  hasNumbers:{type:Boolean,default:false},
  hasSpecialCharacters:{type:Boolean,default:false},
  detectedPatterns:{type:[String],default:[]},
  createdAt:{type:Date,default:Date.now}
});
export default mongoose.model("Analysis",analysisSchema);
