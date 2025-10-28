import axios from "axios";
import { path } from "../apiUrl";
import {
  getItemFromLocal,
  saveItemInLocal,
} from "../utilies/localstorageFunction";
import { postData } from "../utilies/axiosFunction";
// import { useNavigate } from "react-router-dom";
// , { type AxiosRequestConfig }

// const navigate = useNavigate();

const axiosInstance = axios.create({
  baseURL: `${path}`,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    "Cache-Control": "no-cache, no-store, must-revalidate",
    Pragma: "no-cache",
    Expires: "0",
  },
});

axiosInstance.interceptors?.request?.use(
  (config) => {
    const accessToken = getItemFromLocal("accessToken");
    // console.log(config, "req config req block");
    // console.log(accessToken);

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    // console.log(response?.data, "axiosIntercepter response block");

    return response;
  },
  async (error) => {
    if (error?.response && error?.response?.status === 401) {
      const refreshToken = getItemFromLocal("refreshToken");
      if (refreshToken) {
        try {
          const newAccessToken = await postData("/proctedroute", {
            refreshToken,
          });
          // console.log(newAccessToken);
          saveItemInLocal("accessToken", newAccessToken);
          error.config.headers.Authorization = `Bearer ${newAccessToken}`;
          return axiosInstance(error?.config);
        } catch (error) {
          // navigate("login");
        }
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
