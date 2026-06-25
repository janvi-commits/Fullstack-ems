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
    return res.json({
            token,
            user: {
                id: user._id,
                email: user.email,
                role: user.role
            }
        })
    } catch (error) {
        console.log("Login error", error);
        return res.status(500).json({error : "login failed"});
    }
 
}

// Get session for employee and admin
// POST api/auth/session

export const session = async (req, res) => {
    try {
        // 1. Check karo ki kya protect middleware ne req.user set kiya hai
        if (!req.user) {
            return res.status(401).json({ error: "Unauthorized: No user found in request" });
        }

        // 🟢 2. TOOTTA PHUTTA FIX: Token ke andar 'id' bhi ho sakta hai aur '_id' bhi! 
        // Hum dono check karenge taqi koi chance hi na bache galti ka.
        const userId = req.user.id || req.user._id; 

        if (!userId) {
            return res.status(401).json({ error: "Unauthorized: No ID property found in token" });
        }

        // 3. Database se fresh user nikalo
        const user = await User.findById(userId).select("-password"); 

        if (!user) {
            return res.status(404).json({ error: "User not found in database" });
        }

        // 4. Frontend ko data bhej do
        return res.json({ user: user });

    } catch (error) {
        console.error("Session route error:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};
// change password for employee and admin
// POST api/auth/   

export const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        const userId = req.user?.userId;

        if (!userId) {
            return res.status(401).json({
                error: "Unauthorized"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        const isValid = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isValid) {
            return res.status(400).json({
                error: "Current password is incorrect"
            });
        }

        const hashed = await bcrypt.hash(newPassword, 10);

        await User.findByIdAndUpdate(
            userId,
            { password: hashed }
        );

        return res.json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Failed to change password"
        });
    }
};