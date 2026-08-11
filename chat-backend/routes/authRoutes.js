const express = require("express");
const router = express.Router();

const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const requireAuth = require("../middleware/auth");

// ================= REGISTER =================

router.post("/register", async (req, res) => {
    try {

        const { username, password } = req.body;

        const existingUser = await User.findOne({
            username: username.toLowerCase()
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Username already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            username: username.toLowerCase(),
            password: hashedPassword
        });

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});


// ================= LOGIN =================

router.post("/login", async (req, res) => {

    try {

        const { username, password } = req.body;

        console.log("Username entered:", username);
        console.log("Password entered:", password);

        const existingUser = await User.findOne({
            username: username.toLowerCase()
        });

        console.log("User found:", existingUser);

        if (!existingUser) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        console.log("Password Match:", isMatch);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const payload = {
            userId: existingUser._id,
            username: existingUser.username,
            type: "access"
        };

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.status(200).json({
            message: "User successfully login",
            token
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }

});


// ================= PROTECTED TEST ROUTE =================

router.get("/test", requireAuth, (req, res) => {

    res.json({
        message: "Protected route works!"
    });

});


// ================= EXPORT =================

module.exports = router;