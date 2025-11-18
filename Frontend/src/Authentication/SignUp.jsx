import React, { useState } from "react";
import "./SignUp.css";
import { useFormik } from "formik";
import { SignUpValidation } from "../components/Validation/SignUpValidation";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useAxios from "../hooks/useAxios";

const SignUp = () => {
  const navigate = useNavigate();
  const axiosAuth = useAxios();
  const [errorMsg, setErrorMsg] = useState("");
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },
    validationSchema: SignUpValidation,

    onSubmit: async (values, { resetForm }) => {
      try {
        setErrorMsg("");

        const response = await axiosAuth.post("/auth/signup", values);

        toast.success("Registration Successful");
        localStorage.setItem("token", response.data.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.data.user));
        resetForm();
        navigate("/");
      } catch (error) {
        console.log(error);

        setErrorMsg(error.response?.data?.message || "Something went wrong");
      }
    },
  });

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2 className="signup-title">Sign Up</h2>

        {errorMsg && <div className="error-banner">{errorMsg}</div>}

        <form onSubmit={formik.handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              placeholder="Name"
              className={`input ${
                formik.touched.name && formik.errors.name ? "error-border" : ""
              }`}
              name="name"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.name}
            />
            <p
              className="error-msg"
              style={{
                visibility:
                  formik.touched.name && formik.errors.name
                    ? "visible"
                    : "hidden",
              }}
            >
              {formik.errors.name}
            </p>
          </div>

          <div className="input-group">
            <input
              type="email"
              placeholder="Email"
              className={`input ${
                formik.touched.email && formik.errors.email
                  ? "error-border"
                  : ""
              }`}
              name="email"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.email}
            />
            <p
              className="error-msg"
              style={{
                visibility:
                  formik.touched.email && formik.errors.email
                    ? "visible"
                    : "hidden",
              }}
            >
              {formik.errors.email}
            </p>
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              className={`input ${
                formik.touched.password && formik.errors.password
                  ? "error-border"
                  : ""
              }`}
              name="password"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.password}
            />
            <p
              className="error-msg"
              style={{
                visibility:
                  formik.touched.password && formik.errors.password
                    ? "visible"
                    : "hidden",
              }}
            >
              {formik.errors.password}
            </p>
          </div>

          <button type="submit" className="btn">
            Sign Up
          </button>
        </form>
        <p className="switch-auth">
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
