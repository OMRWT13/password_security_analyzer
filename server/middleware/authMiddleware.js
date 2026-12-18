import jwt from "jsonwebtoken";
export default function authMiddleware(req,res,next){
  const header=req.headers.authorization;
  if(!header?.startsWith("Bearer ")) return res.status(401).json({message:"Authentication required."});
  try{
    const decoded=jwt.verify(header.slice(7),process.env.JWT_SECRET);
    req.userId=decoded.userId;
    next();
  }catch{return res.status(401).json({message:"Invalid or expired token."});}
}
