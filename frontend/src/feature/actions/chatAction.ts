import { createAsyncThunk } from "@reduxjs/toolkit";
import { getData } from "../../utilies/axiosFunction";

export const conversation = createAsyncThunk(
  "conversation",
  async (dataChat: { receiverId: string }) => {
    try {
      console.log(dataChat);
      const response = await getData(`getorcreatechat/${dataChat?.receiverId}`);
      console.log(response, "danish");
      return response?.data;
    } catch (error) {
      console.log(error);
    }
  }
);
