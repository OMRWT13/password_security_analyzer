import { validationResult } from "express-validator";
import User from "../models/User.js";
import { comparePassword, hashPassword, publicUser, signToken } from "../utils/security.js";

export async function register(req,res,next){
  try{
    const errors=validationResult(req); if(!errors.isEmpty()) return res.status(400).json({message:errors.array()[0].msg});
    const {name,email,password}=req.body;
    if(await User.findOne({email})) return res.status(409).json({message:"Email already registered."});
    const passwordHash=await hashPassword(password);
    const user=await User.create({name,email,passwordHash});
    res.status(201).json({token:signToken(user._id.toString()),user:publicUser(user)});
  }catch(e){next(e);}
}
export async function login(req,res,next){
  try{
    const errors=validationResult(req); if(!errors.isEmpty()) return res.status(400).json({message:errors.array()[0].msg});
    const {email,password}=req.body;
    const user=await User.findOne({email}).select("+passwordHash");
    if(!user || !(await comparePassword(password,user.passwordHash))) return res.status(401).json({message:"Invalid email or password."});
    res.json({token:signToken(user._id.toString()),user:publicUser(user)});
  }catch(e){next(e);}
}
export async function me(req,res,next){
  try{const user=await User.findById(req.userId);if(!user)return res.status(404).json({message:"User not found."});res.json({user:publicUser(user)});}catch(e){next(e);}
}
