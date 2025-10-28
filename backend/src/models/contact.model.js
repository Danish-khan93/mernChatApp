import { Schema, model } from "mongoose";
import { User } from "./user.model.js";

const contactSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    contactList: [{ type: Schema.Types.ObjectId, ref: "User", required: true }],
  },
  { timestamps: true }
);

export const ContactList = model("ContactList", contactSchema);
