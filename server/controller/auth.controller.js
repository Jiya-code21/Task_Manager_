import user from "../models/user.model.js"
import bcryptjs from "bcryptjs"
import { errorHandler } from "../utils/error.js"
import jwt from "jsonwebtoken"

// ================= SIGNUP =================
export const signup = async (req, res, next) => {
    const { name, email, password, profileImageUrl, adminJoinCode } = req.body

    if (!name || !email || !password || name === "" || email === "" || password === "") {
        return next(errorHandler(400, "All fields are required"))
    }

    const isAlreadyExist = await user.findOne({ email })
    if (isAlreadyExist) {
        return next(errorHandler(400, "User already exists"))
    }

    let role = "user"
    if (adminJoinCode && adminJoinCode === process.env.ADMIN_JOIN_CODE) {
        role = "admin"
    }

    const hashedPassword = bcryptjs.hashSync(password, 10)

    const newUser = new user({
        name,
        email,
        password: hashedPassword,
        profileImageUrl,
        role,
    })

    try {
        await newUser.save()
        res.status(201).json({ message: "Signup Successful" })
    } catch (error) {
        next(error)
    }
}

// ================= SIGNIN =================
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

        //IMPORTANT FIX → role bhi token me bhejna
        const token = jwt.sign(
            { id: validUser._id, role: validUser.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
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

// ================= USER PROFILE =================
export const userProfile = async (req, res, next) => {
    try {
        const foundUser = await user.findById(req.user.id)

        if (!foundUser) {
            return next(errorHandler(404, "User not found"))
        }

        const { password: pass, ...rest } = foundUser._doc
        res.status(200).json(rest)

    } catch (error) {
        next(error)
    }
}
