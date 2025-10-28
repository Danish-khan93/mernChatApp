// user signup login and steps

// 1 extract data from body (done)
// 2 check email is already exist or not
// if not pass hash
// genrate token
import { ContactList } from "../models/contact.model.js";
import { User } from "../models/user.model.js";
import {
  generateAccessToken,
  generateRefreshToken,
  passCompare,
  passHash,
} from "../services/user.service.js";
import { APIResponse } from "../utilies/apiResponse.js";

export const userCreation = async (req, res) => {
  try {
    // get values form form data
    const { firstName, lastName, email, password } = req.body;
    // find duplicate email if email found error if not pass hash
    const existingUser = await User.findOne({ email: { $eq: email } });
    // if user is find the 400 error
    if (existingUser)
      return res.status(400).json({
        status: 400,
        message: "user email already exists",
      });

    // if user not found then hash password
    const hashPass = await passHash(password);
    if (!hashPass) {
      return res.status(400).json({
        status: 400,
        message: "Password Error in server ",
      });
    }
    const userWithHashPass = {
      firstName,
      lastName,
      email,
      password: hashPass,
    };
    const saveUserWithoutToken = await User(userWithHashPass).save();

    // generate Token
    const payloadForTokens = saveUserWithoutToken.toObject();
    const accessToken = generateAccessToken(payloadForTokens);
    const refreshToken = generateRefreshToken(payloadForTokens);
    const findAndUpdateUser = await User.findByIdAndUpdate(
      { _id: payloadForTokens?._id },
      { $set: { refreshToken: refreshToken } },
      { new: true, select: "-password -__v" }
    );

    // console.log(findAndUpdateUser);
    if (!findAndUpdateUser)
      return res
        .status(500)
        .json(new APIResponse(500, "Server Error to update User", null, null));

    // create contact list

    const contactList = await ContactList({
      user: payloadForTokens?._id,
      contactList: [],
    }).save();

    res
      .status(200)
      .json(
        new APIResponse(
          200,
          "user SignUp SuccessFully",
          { ...findAndUpdateUser.toObject(), accessToken },
          null
        )
      );
  } catch (error) {
    // console.log(error);
    res.status(500).json({ message: "Internal Server Error ", data: error });
  }
};

// get all user controller

export const getAllUser = async (req, res) => {
  try {
    const user = await User.find().select("firstName lastName email _id");
    // console.log(user);

    res.status(200).json({ list: user, message: "user list " });
  } catch (error) {
    res.status(500).json({
      message: "server error",
    });
  }
};

// delete user by id

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // const user = await User.findById(id);
    const user = await User.findByIdAndDelete(id);
    // console.log(user);
    res.status(200).json({ message: "delete successfully" });
  } catch (error) {
    res.status(500).json({ message: "server error " });
  }
};

// login

// check req.body
// find data from email
// comapre passward
// jwt token

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: { $eq: email } });
    // console.log(user);

    if (!user) {
      res
        .status(400)
        .json({ message: "email is worng and user are not in app" });
    } else {
      const passCheck = await passCompare(password, user?.password);
      if (passCheck === false) {
        // console.log("topi");

        res.status(400).json({ message: "password is wrong" });
      } else {
        // console.log("topa", user?._id);

        const accessToken = generateAccessToken({
          firstName: user?.firstName,
          lastName: user?.lastName,
          email: user?.email,
          password: user?.password,
          _id: user._id,
        });
        const refreshToken = generateRefreshToken({
          firstName: user?.firstName,
          lastName: user?.lastName,
          email: user?.email,
          password: user?.password,
          _id: user._id,
        });

        const updateUser = await User.findByIdAndUpdate(
          user._id,
          { $set: { refreshToken } },
          { new: true } // returns updated doc
        );

        // console.log(updateUser, "ponka");

        const { password, ...safeUser } = updateUser.toObject();

        res.status(200).json({
          data: { ...safeUser, accessToken, refreshToken },
          message: "User login successfully",
        });
      }
    }
  } catch (error) {
    res.status(500).json({ message: "internal server error" });
  }
};
