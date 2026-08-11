//auth.js is a middleware that checks whether the JWT token sent by the user is valid or not.
//If the token is valid, it calls next to allow access to the protected route; otherwise, it returns 401 Unauthorized.

const jwt = require('jsonwebtoken');
require("dotenv").config();
const secret = process.env.JWT_SECRET;

module.exports = (req, res, next) => {
    const authHeader = req.get('Authorization');
    if(!authHeader) {
        return res.status(401).json({
    message:"Token not provided"
});
    }

    const token = authHeader.replace('Bearer ', '');
    try{
        const payload = jwt.verify(token, secret);
        if(payload.type !== 'access'){
            return res.status(401).json({
    message:"Invalid token"
});
        }
    }
    catch(err){
        if(err instanceof jwt.TokenExpiredError){
            return res.status(401).end('Token expired')
        }
        if(err instanceof jwt.JsonWebTokenError){
            return res.status(401).end('Invalid token');
        }
        return res.status(401).end('Authentication failed');
    }
    next();
}