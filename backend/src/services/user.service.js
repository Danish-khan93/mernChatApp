import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
// pass hash

export const passHash = async (password) => {
  try {
    const hash = await bcrypt.hash(password, 8);
    return hash;
  } catch (error) {
    console.error("Password hashing failed:", error.message);
    throw new Error("Internal server error while hashing password");
  }
};

// compare pass
export const passCompare = async (password, newPass) => {
  const compare = await bcrypt.compare(password, newPass);

  return compare;
};

// access token and refresh token

export const generateAccessToken = (payload) => {
  console.log(payload, "payload");

  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  return accessToken;
};
export const generateRefreshToken = (payload) => {
  const refreshToken = jwt.sign(payload, process.env.JWT_SECRET_refresh, {
    expiresIn: "7d",
  });
  return refreshToken;
};
