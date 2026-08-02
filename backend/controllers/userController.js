import User from "../models/User.js";
import bcrypt from "bcryptjs"
import asyncHandler from  "../middlewares/asyncHandler.js"
import createToken from "../utils/createToken.js"

const createUser =asyncHandler(async(req,res)=>{
    const {username,email,password}= req.body
    if (!username||!email||!password) {
        throw new Error("please fill the fields")
    }
    const userExist= await User.findOne({email})
    if (userExist){
        res.status(400).send("User already exists")

    }
    const salt = await bcrypt.genSalt(10)
    const hashedPassword= await bcrypt.hash(password, salt)
    
    const newUser = new User ({username, email, password :hashedPassword})
    try {
        await newUser.save()
        createToken(res, newUser._id)
        res.status(201).json({
            _id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            isAdmin: newUser.isAdmin,
     });
    } catch (error) {
        res.status(400)
        throw new Error("invalid user data")
    }

})
const loginUser =asyncHandler(async(req,res)=>{
    const {email,password}= req.body

    const userExist= await User.findOne({email})
    if (userExist){
        const isPasswordValid = await bcrypt.compare(password, userExist.password)
        if(isPasswordValid){
            createToken(res, userExist._id)

            res.status(201).json({
            _id: userExist._id,
            username: userExist.username,
            email: userExist.email,
            isAdmin: userExist.isAdmin,
            })
        }
        else{
        res.status(401).json({message:"invalid password"})
    }
    }
    else{
        res.status(401).json({message:"non existing user"})
    }
})
const logoutUser =asyncHandler(async(req,res)=>{
    res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({ message: "Logged out successfully" });

})
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({});
  res.json(users);
});

const getCurrentUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
    });
  } else {
    res.status(404);
    throw new Error("User not found.");
  }
});

const updateCurrentUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.username = req.body.username || user.username;
    user.email = req.body.email || user.email;

    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(req.body.password, salt);
      user.password = hashedPassword;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      username: updatedUser.username,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
    });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

export {createUser,loginUser,getAllUsers,updateCurrentUserProfile,getCurrentUserProfile,logoutUser}