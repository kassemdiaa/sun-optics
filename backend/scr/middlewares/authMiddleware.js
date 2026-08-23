const jwt = require("jsonwebtoken")
const Blacklist = require("../models/blacklistModel")
const User = require("../models/userModel")

async function auth (req,res,next){
try{
    const header=req.headers.authorization
    if(!header){
        return res.status(401).json({
            message:"No Token Found"
        })
    }
    const token=header.split(" ")[1]

    // Check if token is blacklisted (user logged out)
    const isBlacklisted = await Blacklist.findOne({ token })
    if (isBlacklisted) {
        return res.status(401).json({
            message: "Token is invalid (logged out)"
        })
    }
    
        const decode=jwt.verify(token,process.env.JWT_SECRET)

        // Check if user is blocked
        const dbUser = await User.findById(decode.id)
        if (!dbUser) {
            return res.status(401).json({
                message: "User not found"
            })
        }
        if (dbUser.isBlocked) {
            return res.status(403).json({
                message: "Your account has been blocked"
            })
        }

        req.user=decode
        next()
    }
    catch(err){
        res.status(401).json({
            message:"invalid token"
        })
    }
}
module.exports=auth