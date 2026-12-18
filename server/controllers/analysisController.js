import mongoose from "mongoose";
import Analysis from "../models/Analysis.js";

const allowedPatterns=["common-password","repeated-characters","sequential-characters","keyboard-pattern","simple-substitution"];

export async function createAnalysis(req,res,next){
  try{
    const {score,strengthLevel,passwordLength,hasUppercase,hasLowercase,hasNumbers,hasSpecialCharacters,detectedPatterns=[]}=req.body;
    if([score,passwordLength].some(v=>typeof v!=="number") || score<0 || score>100 || passwordLength<0 || passwordLength>1000) return res.status(400).json({message:"Invalid analysis data."});
    if(!["Very Weak","Weak","Moderate","Strong","Very Strong"].includes(strengthLevel)) return res.status(400).json({message:"Invalid strength level."});
    const safePatterns=Array.isArray(detectedPatterns)?detectedPatterns.filter(p=>allowedPatterns.includes(p)).slice(0,10):[];
    const item=await Analysis.create({userId:req.userId,score,strengthLevel,passwordLength,hasUppercase:!!hasUppercase,hasLowercase:!!hasLowercase,hasNumbers:!!hasNumbers,hasSpecialCharacters:!!hasSpecialCharacters,detectedPatterns:safePatterns});
    res.status(201).json({analysis:item});
  }catch(e){next(e);}
}
export async function getAnalyses(req,res,next){
  try{const analyses=await Analysis.find({userId:req.userId}).sort({createdAt:-1}).limit(200);res.json({analyses});}catch(e){next(e);}
}
export async function getAnalysis(req,res,next){
  try{if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({message:"Invalid analysis id."});const item=await Analysis.findOne({_id:req.params.id,userId:req.userId});if(!item)return res.status(404).json({message:"Analysis not found."});res.json({analysis:item});}catch(e){next(e);}
}
export async function deleteAnalysis(req,res,next){
  try{if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({message:"Invalid analysis id."});const result=await Analysis.deleteOne({_id:req.params.id,userId:req.userId});if(!result.deletedCount)return res.status(404).json({message:"Analysis not found."});res.json({message:"Analysis deleted."});}catch(e){next(e);}
}
export async function clearAnalyses(req,res,next){
  try{await Analysis.deleteMany({userId:req.userId});res.json({message:"History cleared."});}catch(e){next(e);}
}
