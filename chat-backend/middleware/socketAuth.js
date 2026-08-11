const jwt = require("jsonwebtoken");
require("dotenv").config();

module.exports = (socket, next) => {
    // Authentication Middleware
   
      const token = socket.handshake.auth?.token;
      if (!token) {
        return next(new Error('Authentication error: Token required'));
      }
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        socket.user = decoded; // Attach user info to the socket object
        next();
      } catch (error) {
        return next(new Error('Authentication error: Invalid token'));
      }
    
    
    
};