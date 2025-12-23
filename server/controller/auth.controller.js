import user from "../models/user.model.js"
import bcryptjs from "bcryptjs"
import { errorHandler } from "../utils/error.js"
import jwt from "jsonwebtoken"
export const signup=async(req,res,next)=>{
    const {name,email,password,profileImageUrl,adminJoinCode}=req.body


    if(!name || !email || !password || name==="" || email==="" || password===""){
        return next(errorHandler(400,"All fields are required"))
    }
    //Check if user is already exists
    const isAlreadyExist=await user.findOne({email})

    if(isAlreadyExist){
    return next(errorHandler(400,"User already exists"))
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
    next(error.message)
    }
}

export const signin = async (req, res, next) => {
    try {
        const { email, password } = req.body

        if (!email || !password || email === "" || password === "") {
            return next(errorHandler(400, "All fields are required"))
        }

        const validUser = await user.findOne({ email })

        if (!validUser) {
            return next(errorHandler(404, "User not found"))
        }

        const validPassword = bcryptjs.compareSync(password, validUser.password)

        if (!validPassword) {
            return next(errorHandler(400, "Invalid credentials"))
        }

        const token = jwt.sign(
            { id: validUser._id },
            process.env.JWT_SECRET
        )

        const { password: pass, ...rest } = validUser._doc

        res
          .status(200)
          .cookie("access_token", token, { httpOnly: true })
          .json(rest)

    } catch (error) {
        next(error)
    }
}







