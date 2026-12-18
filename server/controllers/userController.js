import User from "../models/User.js";
import { publicUser } from "../utils/security.js";
export async function profile(req,res,next){try{const user=await User.findById(req.userId);if(!user)return res.status(404).json({message:"User not found."});res.json({user:publicUser(user)});}catch(e){next(e);}}
