import JwtAuth from "../models/JWT.model.js";
import JwtUser from "../models/Jwt-User.model.js";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//Function

export const registerPage = (req, res) => {
  res.render("jwt/register-page");
};

export const loginPage = (req, res) => {
  res.render("jwt/login-page");
};

//Register
export const register = async (req, res) => {
  const { userName, email, password } = req.body;

  const existingUser = await JwtUser.findOne({
    $or: [{ userName }, { email }],
  });
  if (existingUser)
    return res.json({ message: "User Name and Emial Already exist" });

  //hashPassword
  const hashPassword = await bcrypt.hash(password, 10);
  await JwtAuth.create({
    userName,
    email,
    password: hashPassword,
  });
  res.json("Register Successfully");
};

//Login
export const login = async (req, res) => {
  const { email, password } = req.body;

  const isUser = await JwtAuth.findOne({ email });
  if (!isUser) return res.status(404).json("User Not Found");

  const isMatch = await bcrypt.compare(password, isUser.password);
  if (!isMatch) return res.status(400).json({ message: "Password not match" });

  const token = jwt.sign(
    {
      userId: isUser._id,
      username: isUser.userName,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" },
  );
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 24 * 60 * 60,
  });
  res.json({ Token: token });
};

export const logout = async (req, res) => {
  res.json({ message: "Logged out successfully" });
};

//Crud
export const AddUser = async (req, res) => {
  const addNewUser = await JwtUser.create(req.body);
  res.status(200).json(addNewUser);
};

export const getUser = async (req, res) => {
  const getUser1 = await JwtUser.find();
  res.json(getUser1);
};

export const getOneUser = async (req, res) => {
  const findOne = await JwtUser.findById(req.params.id);
  if (!findOne) {
    return res.status(404).json({ message: "User Not Found" });
  }
  res.json(findOne);
};

export const updateUser = async (req, res) => {
  const update = await JwtUser.findByIdAndUpdate(req.params.id, req.body);
  if (!update) {
    res.status(404).json({ message: "User Not Found" });
  }
  res.json(update);
};

export const deleteUser = async (req, res) => {
  const delit = await JwtUser.findByIdAndDelete(req.params.id);
  if (!delit) {
    res.status(404).json({ message: "User Not Found" });
  }
  res.status(200).json({ message: "User Deleted" });
};
