import * as Yup from "yup";
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

export const SignInValidation = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .matches(passwordRegex, "min 6 char, 1 letter & 1 number")
    .required("Password is required"),
});
