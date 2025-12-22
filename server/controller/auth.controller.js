import user from "../models/user.model.js"
import bcryptjs from "bcryptjs"

export const signup=async(req,res)=>{
    const {name,email,password,profileImageUrl,adminJoinCode}=req.body


    if(!name || !email || !password || name==="" || email==="" || password===""){
        return res.status(400).json({
            message:"All fields are required"
        })
    }
    //Check if user is already exists
    const isAlreadyExist=await user.findOne({email})

    if(isAlreadyExist){
    return res.status(400)
    .json({
        success:false,
        message:"User already exists"
    })
    }

    //check user role
    let role="user"

    if(adminJoinCode && adminJoinCode === process.env.ADMIN_JOIN_CODE){
        role="admin"
    }

    const hashedPassword=bcryptjs.hashSync(password,10)


    const newUser=new user({
        name,
        email,
        password:hashedPassword,
        profileImageUrl,
        role:role,
    })

    try{
        await newUser.save()
        res.json("Signup Successful")
    }
    catch(error){
        res.status(500).json({
            message:error.message()
        })

    }
}






