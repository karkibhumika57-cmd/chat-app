const express =require('express')
const router =express.Router();
const requireAuth = require("../middleware/auth");
const Message = require("../models/Message");
const { populate } = require('../models/User');

router.get('/',requireAuth,async(req,res)=>{
    const oldmessage = await Message.find().populate('userId','username');
    res.json(oldmessage)
})
module.exports = router;