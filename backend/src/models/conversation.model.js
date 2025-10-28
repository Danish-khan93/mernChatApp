import { Schema, model } from "mongoose";

const conversation = new Schema(
  {
    participants: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

export const Conversation = model("Conversation", conversation);
