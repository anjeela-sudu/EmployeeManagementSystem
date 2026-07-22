const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();


router.post("/login", async(req,res)=>{

    try{

        const {username,password}=req.body;

        const user = await User.findOne({username});


        if(!user){
            return res.status(400).json({
                message:"User not found"
            });
        }


        const match = await bcrypt.compare(
            password,
            user.password
        );


        if(!match){
            return res.status(400).json({
                message:"Wrong Password"
            });
        }


        const token = jwt.sign(
            {id:user._id},
            "secretkey"
        );


        res.json({
            token,
            username:user.username
        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});


module.exports = router;