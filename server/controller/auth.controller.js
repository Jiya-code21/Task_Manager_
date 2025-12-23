import User from "../models/user.model.js"
import bcryptjs from "bcryptjs"
import { errorHandler } from "../utils/error.js"
import jwt from "jsonwebtoken"

// ================= SIGNUP =================
export const signup = async (req, res, next) => {
    const { name, email, password, profileImageUrl, adminJoinCode } = req.body

    if (!name || !email || !password) {
        return next(errorHandler(400, "All fields are required"))
    }

    const isAlreadyExist = await User.findOne({ email })
    if (isAlreadyExist) {
        return next(errorHandler(400, "User already exists"))
    }

    let role = "user"
    if (adminJoinCode === process.env.ADMIN_JOIN_CODE) {
        role = "admin"
    }

    const hashedPassword = bcryptjs.hashSync(password, 10)

    const newUser = new User({
        name,
        email,
        password: hashedPassword,
        profileImageUrl,
        role,
    })

    await newUser.save()
    res.status(201).json({ message: "Signup Successful" })
}

// ================= SIGNIN =================
export const signin = async (req, res, next) => {
    try {
        const { email, password } = req.body

        const validUser = await User.findOne({ email })
        if (!validUser) {
            return next(errorHandler(404, "User not found"))
        }

        const validPassword = bcryptjs.compareSync(password, validUser.password)
        if (!validPassword) {
            return next(errorHandler(400, "Invalid credentials"))
        }

        const token = jwt.sign(
            { id: validUser._id, role: validUser.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

        const { password: pass, ...rest } = validUser._doc

        res
            .cookie("access_token", token, { httpOnly: true })
            .status(200)
            .json(rest)

    } catch (error) {
        next(error)
    }
}

// ================= USER PROFILE =================
export const userProfile = async (req, res, next) => {
    try {
        const foundUser = await User.findById(req.user.id)

        if (!foundUser) {
            return next(errorHandler(404, "User not found"))
        }

        const { password: pass, ...rest } = foundUser._doc
        res.status(200).json(rest)

    } catch (error) {
        next(error)
    }
}

// ================= UPDATE PROFILE =================
export const updateUserProfile = async (req, res, next) => {
    try {
        const foundUser = await User.findById(req.user.id)

        if (!foundUser) {
            return next(errorHandler(404, "User not found"))
        }

        foundUser.name = req.body.name || foundUser.name
        foundUser.email = req.body.email || foundUser.email

        if (req.body.password) {
            foundUser.password = bcryptjs.hashSync(req.body.password, 10)
        }

        await foundUser.save()

        const { password: pass, ...rest } = foundUser._doc
        res.status(200).json(rest)

    } catch (error) {
        next(error)
    }
}


export const uploadImage=async(req,res,next)=>{
    try{
        if(!req.file){
            return next(errorHandler(400,"No file uploaded"))
        }

        const imageUrl=`${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`

        res.status(200).json({imageUrl})
        

    }
    
    catch(error){
        next(error)
    }
}