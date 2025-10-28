import express from "express";
import {
  addUserInContactList,
  chatContact,
  getorcreatechat,
  searchContact,
} from "../controllers/chat.controller.js";
import { verifyToken } from "../middleware/tokenVarification.middleware.js";
const chatRoutes = express.Router();

chatRoutes.get("/getallcontact", verifyToken, chatContact);
chatRoutes.get("/search", searchContact);
chatRoutes.post("/addcontact", verifyToken, addUserInContactList);
chatRoutes.get("/getorcreatechat/:id", verifyToken, getorcreatechat);

export default chatRoutes;
