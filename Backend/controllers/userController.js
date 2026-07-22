const User = require("../models/User");


// Register Admin
exports.registerUser = async(req,res)=>{

    try{

        const user = await User.create(req.body);

        res.status(201).json({
            message:"User Created",
            user
        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};




// Login
exports.loginUser = async(req,res)=>{

    try{

        const {username,password}=req.body;


        const user = await User.findOne({
            username:username
        });


        if(!user){

            return res.status(404).json({
                message:"User not found"
            });

        }



        if(user.password !== password){

            return res.status(401).json({
                message:"Wrong Password"
            });

        }



        res.json({
            message:"Login Successful",
            user
        });



    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};