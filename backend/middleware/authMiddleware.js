import jwt from "jsonwebtoken";

const protect = (req, res, next) =>{
    try{

        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "No token Provided"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.DTUBE_CONSTELLATION_Conspiracy_SECRET
        
        );

        req.user = decoded;

        next();

    } catch(error){
        return res.status(401).json({
            message:"Invalid Token"
        });
    }
};

export default protect;