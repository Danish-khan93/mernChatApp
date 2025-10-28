import { useFormik } from "formik";
import { CustomButton, CustomInputField, CustomText } from "../component";
import { Box } from "@mui/material";
// import axios from "axios";
import {
  signupForm,
  signupSchema,
  type signupFormType,
} from "../typesAndInitValues/signupTypesAndInitValues";
import { Link } from "react-router-dom";
import { postData } from "../utilies/axiosFunction";
import { useNavigate } from "react-router-dom";
import { saveItemInLocal } from "../utilies/localstorageFunction";
// import { path } from "../apiUrl";
const SignUp = () => {
  const navigate = useNavigate();
  const formik = useFormik<signupFormType>({
    initialValues: signupForm,
    validationSchema: signupSchema,
    onSubmit: async (value) => {
      // console.log(value);
      try {
        const data = await postData("usercreate", value);
        if (data) {
          console.log(data,"datadata");
          const userDetail = {
            firstName:data?.data?.firstName,
            lastName:data?.data?.lastName,
            email:data?.data?.email,
            _id:data?.data?._id,
          }
          
          saveItemInLocal("accessToken", data?.data?.accessToken);
          saveItemInLocal("refreshToken", data?.data?.refreshToken);
          saveItemInLocal("user", userDetail);
          navigate("/home");
        }
      } catch (error) {
        console.log(error);
      }
    },
  });

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          gap: "10px",
          width: "30%",
        }}
        autoComplete="off"
        component={"form"}
        onSubmit={formik?.handleSubmit}
      >
        <CustomText variant="h4">Sign Up</CustomText>
        <CustomInputField
          name={"firstName"}
          type={"text"}
          label="First Name"
          formik={formik}
          placeholder="Enter First Name"
          required={true}
        />
        <CustomInputField
          name={"lastName"}
          type={"text"}
          label="Last Name"
          formik={formik}
          placeholder="Enter Last Name"
          required={true}
        />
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
        <Box
          sx={{
            display: "flex",
            gap: "5px",
          }}
        >
          <CustomText variant="body1">I have already an Account? </CustomText>

          <Link to={"/login"}>
            <CustomText variant="body1">Login</CustomText>
          </Link>
        </Box>
        <CustomButton type="submit">Sign Up</CustomButton>
      </Box>
    </Box>
  );
};

export default SignUp;
