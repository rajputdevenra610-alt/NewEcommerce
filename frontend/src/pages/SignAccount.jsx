import React, { useContext, useState } from "react";
import LoginIcons from "../assets/signin.gif";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import imageTobase64 from "../helpers/imageTobase64";
import SummaryApi from "../comman";
import { toast } from "react-toastify";
import Context from "../context";

export const SignAccount = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const {fetchUserDetails,fetchUserAddToCart}=useContext(Context);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmpassword: "",
    profilepic: "",
  });

  const navigate = useNavigate();

  // Handle Input Change
  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (data.password !== data.confirmpassword) {
      toast.error("Please check your password and confirm password");
      return;
    }

    try {
      const response = await fetch(SummaryApi.signUp.url, {
        method: SummaryApi.signUp.method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        toast.success(result.message);
        navigate("/");
          fetchUserDetails()
         fetchUserAddToCart()
      } else if (result.error) {
        toast.error(result.message);
      }

    } catch (error) {
      toast.error("Something went wrong!");
    }
  };

  // Handle Image Upload
  const handleUploadPic = async (e) => {
    const file = e.target.files[0];
    const imagepic = await imageTobase64(file);

    setData((prev) => ({
      ...prev,
      profilepic: imagepic,
    }));
  };

  return (
    <section id="signup">
      <div className="container mx-auto p-2 my-2">
        <div className="bg-white max-w-sm w-full mx-auto py-5 p-2">

          {/* Profile Image */}
          <div className="w-20 h-20 mx-auto relative overflow-hidden rounded-full">
            <img src={data.profilepic || LoginIcons} alt="profile" />

            <label>
              {!data.profilepic && (
                <div className="text-xs bg-slate-200 pb-4 text-center absolute bottom-0 w-full cursor-pointer">
                  Upload photo
                </div>
              )}
              <input
                type="file"
                className="hidden"
                onChange={handleUploadPic}
              />
            </label>
          </div>

          {/* Form */}
          <form
            className="pt-6 flex flex-col gap-2"
            onSubmit={handleSubmit}
          >

            {/* Name */}
            <div>
              <label>Name:</label>
              <div className="bg-slate-100 p-2">
                <input
                  type="text"
                  placeholder="Enter name"
                  name="name"
                  value={data.name}
                  onChange={handleOnChange}
                  className="w-full outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label>Email:</label>
              <div className="bg-slate-100 p-2">
                <input
                  type="email"
                  placeholder="Enter email"
                  name="email"
                  value={data.email}
                  onChange={handleOnChange}
                  className="w-full outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label>Password:</label>
              <div className="bg-slate-100 p-2 flex">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  name="password"
                  value={data.password}
                  onChange={handleOnChange}
                  className="w-full outline-none bg-transparent"
                  required
                />
                <div
                  className="cursor-pointer"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </div>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label>Confirm Password:</label>
              <div className="bg-slate-100 p-2 flex">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Enter confirm password"
                  name="confirmpassword"
                  value={data.confirmpassword}
                  onChange={handleOnChange}
                  className="w-full outline-none bg-transparent"
                  required
                />
                <div
                  className="cursor-pointer"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="bg-amber-900 text-white px-6 py-2 w-full max-w-[150px] rounded-full hover:scale-110 transition-all mx-auto block mt-6"
            >
              Sign Up
            </button>
          </form>

          <p className="mt-8">
            Have you account?{" "}
            <Link to="/login" className="text-blue-500 underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};
