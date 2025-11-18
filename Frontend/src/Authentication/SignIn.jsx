import React, { useState } from "react";
import { useFormik } from "formik";
import "./SignIn.css";
import { SignInValidation } from "../components/Validation/SignInValidation";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useAxios from "../hooks/useAxios";

const SignIn = () => {
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  const axiosAuth = useAxios();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: SignInValidation,

    onSubmit: async (values) => {
      try {
        setErrorMsg("");
        const response = await axiosAuth.post("/auth/signin", values);

        toast.success("Login successful");

        localStorage.setItem("token", response.data.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.data.user));

        navigate("/");
      } catch (error) {
        setErrorMsg(error.response?.data?.message || "Something went wrong");
      }
    },
  });

  return (
    <div className="container">
      <div className="box">
        <h2 className="title">Sign In</h2>

        {errorMsg && <div className="error-banner">{errorMsg}</div>}
        <form onSubmit={formik.handleSubmit}>
          {/* Email */}
          <div className="group">
            <input
              type="text"
              name="email"
              placeholder="Email"
              className={`input ${
                formik.touched.email && formik.errors.email
                  ? "error-border"
                  : ""
              }`}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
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

          {/* Password */}
          <div className="group">
            <input
              type="password"
              placeholder="Password"
              className={`input ${
                formik.touched.password && formik.errors.password
                  ? "error-border"
                  : ""
              }`}
              name="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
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
            Sign In
          </button>
        </form>
        <p className="switch-auth">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
