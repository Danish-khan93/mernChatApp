import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { generateAccessToken } from "../services/user.service.js";
import { User } from "../models/user.model.js";
dotenv.config();
const protectedRoutes = express.Router();

protectedRoutes.post("/proctedroute", async (req, res) => {
  try {
    const { refreashToken } = req.body;

    if (!refreashToken) {
      res.status(401).json({ message: "unauthorized" });
    }

    const decode = jwt.verify(refreashToken, process.env.JWT_SECRET_refresh);
    // const accessToken = generateAccessToken(decode, process?.env?.JWT_SECRET);
    console.log(decode);
    const { firstName, lastName, email, password } = decode;
    const accessToken = jwt.sign(
      { firstName, lastName, email, password },
      process.env.JWT_SECRET
    );

    res.status(200).json({ accessToken });
  } catch (error) {
    res.status(500).json({ message: "error in token generation" });
  }
});

export default protectedRoutes;
