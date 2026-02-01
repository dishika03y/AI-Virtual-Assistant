import React, { useState, useContext } from "react";
import bgImage from "../assets/bgImage.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/userContext.jsx";
import axios from "axios";
const SignUp = () => {
  const [show, setShow] = useState(false);
  const { serverURL } = useContext(userDataContext);
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverURL}/api/user/register`,
        {
          name,
          email,
          password,
        },
        { withCredentials: true },
      );
      console.log(result.data);
      setLoading(false);
      navigate("/login");
      // Handle successful signup (e.g., navigate to login or home page)
    } catch (error) {
      console.error("Signup failed:", error);
      setError(error.response.data.message);
      setLoading(false);
      // Handle signup error (e.g., show error message to user)
    }
  };

  return (
    <div
      className="w-screen h-screen bg-cover flex justify-center items-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <form
        className="w-[90%] h-150 max-w-150 bg-black/50 backdrop-blur rounded-lg shadow-lg shadow-black flex flex-col items-center justify-center px-5 gap-5"
        onSubmit={handleSignUp}
      >
        <h1 className="text-white text-[30px] font-semibold mb-7.5">
          Regiter to <span className="text-blue-400">Virtual Assistant</span>
        </h1>
        <input
          type="text"
          placeholder="Enter your Name"
          className="w-full h-12.5 outline-none border border-white bg-transparent text-white placeholder-gray-300 px-5 py-2.5 rounded-full text-[18px]"
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Enter your Email"
          className="w-full h-12.5 outline-none border border-white bg-transparent text-white placeholder-gray-300 px-5 py-2.5 rounded-full text-[18px]"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <div className="relative w-full flex">
          <input
            type={show ? "text" : "password"}
            className="w-full outline-none border border-white bg-transparent text-white placeholder-gray-300 px-5 py-2.5 rounded-full text-[18px]"
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white cursor-pointer"
          >
            {show ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        {error.length > 0 && <p className="text-red-500 text-sm">*{error}</p>}
        <button
          className="min-w-62.5 h-15 bg-white rounded-full text-black font-semibold cursor-pointer shadow-md shadow-black mt-7.5 hover:shadow-lg hover:shadow-black transition-all duration-300"
          disabled={loading}
        >
          {loading ? "Loading..." : "SignUp"}
        </button>
        <p className="text-white text-[15px]">
          Already have an account?{" "}
          <button
            className="text-blue-400 cursor-pointer"
            onClick={() => navigate("/signin")}
          >
            LogIn
          </button>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
