import axios from "axios";
// import { isAxiosError } from "axios";
import { path } from "../apiUrl";
// import { toast } from "react-toastify";
import axiosInstance from "../axios/axiosIntercepter";
// import { axiosInstance } from "../axios/axiosIntercepter";

export const getData = async (endPoint: string) => {
  try {
    const response = await axiosInstance.get(`${path}/${endPoint}`);
    // console.log(response);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const postData = async (endPoint: string, data: any) => {
  try {
    const response = await axiosInstance.post(`${path}/${endPoint}`, data);
    console.log(response?.data?.data);
    return response?.data;
  } catch (error) {
    if (axios?.isAxiosError(error)) {
      // console.log(error?.response?.data?.message);
      // toast.error(error?.response?.data?.message);
      throw new Error(error?.response?.data?.message);
    }
  }
};
