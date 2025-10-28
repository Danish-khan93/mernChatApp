export const signupForm = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};
export const loginForm = {
  email: "",
  password: "",
};

export type signupFormType = typeof signupForm;
export type loginFormType = typeof loginForm;

import * as yup from "yup";

export const signupSchema = yup.object().shape({
  firstName: yup.string().required("First name required"),
  lastName: yup.string().required("Last name required"),
  email: yup.string().required("Email required"),
  password: yup.string().required("Password required"),
});
