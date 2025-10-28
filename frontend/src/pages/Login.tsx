import { useFormik } from "formik";
import { CustomButton, CustomInputField, CustomText } from "../component";
import { Box } from "@mui/material";
import { loginForm } from "../typesAndInitValues/signupTypesAndInitValues";
import { Link, useNavigate } from "react-router-dom";
import {
  removeItemsFromLocal,
  saveItemInLocal,
} from "../utilies/localstorageFunction";
import { postData } from "../utilies/axiosFunction";
import { toast } from "react-toastify";
import { socket } from "../socket";
import { useEffect } from "react";
const Login = () => {
  const navigate = useNavigate();
  const location = window?.location?.pathname;
  // console.log(location);

  useEffect(() => {
    if (location === "/login") {
      removeItemsFromLocal();
    }
  }, [location]);

  const formik = useFormik({
    initialValues: loginForm,
    // validationSchema:
    onSubmit: async (value) => {
      // console.log(value);
      try {
        const data = await postData("login", value);
        // console.log(data, "data");

        if (data) {
          const userDetail = {
            firstName: data?.data?.firstName,
            lastName: data?.data?.lastName,
            email: data?.data?.email,
            _id: data?.data?._id,
          };

          saveItemInLocal("accessToken", data?.data?.accessToken);
          saveItemInLocal("refreshToken", data?.data?.refreshToken);
          saveItemInLocal("user", userDetail);
          socket.emit("connectUser_active", userDetail);
          toast.success(data?.message);
          navigate("/home");
        }
      } catch (error: any) {
        console.log(error.message);
        toast.error(error.message);
      }
    },
  });

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        width: "100%",
      }}
    >
      <Box
        sx={{
          width: "30%",
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          gap: "10px",
        }}
        component={"form"}
        onSubmit={formik?.handleSubmit}
      >
        <CustomText variant="h4">Login</CustomText>
        <CustomInputField
          name={"email"}
          type={"email"}
          label="Email"
          formik={formik}
          placeholder="Enter Last Name"
          required={true}
        />
        <CustomInputField
          name={"password"}
          type={"password"}
          label="Password"
          formik={formik}
          placeholder="Enter Password"
          required={true}
        />
        <CustomButton type="submit">Login</CustomButton>

        <Box
          sx={{
            display: "flex",
            gap: "5px",
          }}
        >
          <CustomText variant="body1">I have already an Account? </CustomText>

          <Link to={"/"}>
            <CustomText variant="body1">Sign Up</CustomText>
          </Link>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;
