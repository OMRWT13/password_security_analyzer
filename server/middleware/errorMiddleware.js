export function notFound(req,res){res.status(404).json({message:"Resource not found."})}
export function errorHandler(err,req,res,next){console.error(err.message);res.status(err.status||500).json({message:err.status?err.message:"Server error."})}
