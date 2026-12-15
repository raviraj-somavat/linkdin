import bcrypt from "bcryptjs";
import User from "../models/User.model.js";
import gentoken from "../config/token.js";

export const signUp = async (req, res) => {

    try {
        let { username, firstName, lastName, email, password } = req.body;
        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            return res.status(400).json({ message: "Email already exists" });
        }
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: "Username already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            username,
            firstName,
            lastName,
            email,
            password: hashedPassword
        });
        console.log("User created successfully");
        const token =await gentoken(newUser._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });
        res.status(201).json({ message: "User created successfully", user: newUser, token });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
export const login = async (req, res) => {
    try {
        let {email,password}=req.body
        const user=await User.findOne({email})
        if(!user){
         return res.status(400).json({message:"user doesnot exist"})
        }
        let isMatch= await bcrypt.compare(password,user.password)
        if(!isMatch){
           return res.status(400).json({message:"incorrect password"})
        }
        let token = gentoken(user._id, "7d")
        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:"strict",
            maxAge:7*24*60*60*1000 // 7 days
        })
        console.log(`the login is success`)
        return res.status(200).json({message:"the login is successfull",user,token})    

    } catch (error) {
        console.log(`error :${error}`)
        return res.status(500).json({message:"login error"})
    }
}
export const logOut=(req,res)=>{
    try{
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        })
        res.status(200).json({massege:"logut succeessfully"})
    }catch(error){
        console.log(error)
        return res.status(400).json({massege:"error while logout"})
    }
}