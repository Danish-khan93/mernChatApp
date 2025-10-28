import express from "express";
import {
  userCreation,
  getAllUser,
  deleteUser,
  userLogin,
} from "../controllers/user.controllers.js";
import { verifyToken } from "../middleware/tokenVarification.middleware.js";

const userRoutes = express.Router();

userRoutes.get("/alluser", verifyToken, getAllUser);
userRoutes.delete("/user/:id", verifyToken, deleteUser);
userRoutes.post("/usercreate", userCreation);
userRoutes.post("/login", userLogin);
export default userRoutes;
