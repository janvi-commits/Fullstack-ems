import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const login = async(req, res) => {
    try {
        const {email, password} = req.body

 const user = await User.findOne({email})
 if(!user) return res.status(404).json({error : "User not found"})

    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch) return res.status(404).json({error : "Invalid Credentials"})

    const payload = {
         userId : user._id.toString(),
        email : user.email,
        role : user.role
    }
    const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn:"7d"});
    return res.json({token})
    } catch (error) {
        consolerror("Login error", error);
        return res.ststus(500).json({error : "login failed"});
    }
 
}

// Get session for employee and admin
// POST api/auth/session

export const session = async(req, res) => {
    const session = req.session;
    return res.json({user: session})
}

// change password for employee and admin
// POST api/auth/change-password

export const changePassword = async(req, res) => {
    try {
        const session = req.session;
        const {currentPassword, newPassword} = req.body;
        if(!currentPassword || !newPassword) return res.status(400).json({error : "Both Passwords are required"})
        const user = await User.findOne(session.userId)
        if(!user) return res.status(400).json({error : "User not found"})
        const isValid = await bcrypt.compare(currentPassword, user.password)
        if(!isValid) return res.status(400).json({error : "Current Password is Incorrect"})
        const hashed = await bcrypt.hash(newPassword, 10);
    await User.findByIdAndUpdate(session.userId, {password : hashed})
    return res.json({success:true})
        
    } catch (error) {
        return res.status(500).json({error : "failed to change password"})
    }
}