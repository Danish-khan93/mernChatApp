import { createAsyncThunk } from "@reduxjs/toolkit";
import { getData, postData } from "../../utilies/axiosFunction";

export const contactListAction = createAsyncThunk(
  "contactList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getData("getallcontact");
      return response?.data?.data;
    } catch (error) {
      rejectWithValue(error);
    }
  }
);

export const addConatctInList = createAsyncThunk(
  "addConatctInList",
  async (data:{userId:string}, { rejectWithValue }) => {
    try {
      const response = await postData(`addcontact`, data);
      // console.log(response);
      return response?.data
    } catch (error) {
      console.log(error);
      rejectWithValue(error);
    }
  }
);
