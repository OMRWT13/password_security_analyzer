import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function hashPassword(password){return bcrypt.hash(password,12);}
export async function comparePassword(password,hash){return bcrypt.compare(password,hash);}
export function signToken(userId){return jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"7d"});}
export function publicUser(user){return {_id:user._id,name:user.name,email:user.email,createdAt:user.createdAt};}
