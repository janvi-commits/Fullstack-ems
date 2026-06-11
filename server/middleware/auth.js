
export const protect = async (req, res, next) => {
 try {
    const authHeader = auth.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(400).json({error : "unauthorised"})
    }
    const token = authHeader.split("")[1];
    const decode = jwt.verify(token, Process.env.JWT_SECRET)
    if(!decode){
        return res.status(400).json({error : "unauthorised"})

    }
    req.session = decode;
} catch (error) {
    
}   
}

export const protectAdmin = (req, res, next)=>{
    if(req?.session?.role !== "ADMIN") {
        return res.status(403).json({error : "Admin access required"})

    }
    next()
}
