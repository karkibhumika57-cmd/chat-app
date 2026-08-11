const express =require('express')
const { createServer } = require("http");  //HTTP
const { Server } = require("socket.io");  //SOCKET.IO
const app =express();
const httpServer = createServer(app);  // 2. WRAPPING EXPRESS IN HTTPSERVER
const mongoose =require('mongoose')
const cors =require("cors");
require('dotenv').config();
const PORT = process.env.PORT || 5000;
const socketAuth = require("./middleware/socketAuth");
const authRoutes=require('./routes/authRoutes.js')
const messageRoutes=require('./routes/messageRoutes.js')
app.use(express.json());
app.use(cors());
const Message =require ('./models/Message.js')
app.use('/api/auth', authRoutes)
app.use('/api/messages',messageRoutes)
// 3. Attach Socket.io to the HTTP Server
const io = new Server(httpServer, {
  cors: {
    origin: "https://chat-app-1-kirl.onrender.com", // Change to your client's URL
    methods: ["GET", "POST"]
  }
});


io.use(socketAuth)

io.on('connection', (socket) => {
      console.log('A user connected:', socket.id);
    
      socket.on('send_message', async (data)=>{
        try{

            const newMessage = await Message.create({
              userId:socket.user.userId,
              message: data.message
            })
            await newMessage.populate("userId");
             // Broadcast to everyone
            io.emit("receive_message", newMessage);
        }
        catch(error){
console.log(error);

        }
      })
      socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
      });
    });

//Connect Mongodb
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Mongodb Connect Successfully")
})
.catch((err)=>{
    console.log(err);
    
})
app.get('/',(req,res)=>{
    res.send('React app is alive')
    
})

httpServer.listen(PORT,()=>{
     console.log(`Server running on port ${PORT}`);
})