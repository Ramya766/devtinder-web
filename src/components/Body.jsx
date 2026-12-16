import React from "react";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import axios from "axios";
import { Outlet, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constant.js";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice.js";

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const res = await axios.get(BASE_URL + "/profile/view", {
        withCredentials: true,
      });
      dispatch(addUser(res.data));
    } catch (err) {
      if (err.response === 401) {
        navigate("/login");
      }
      console.log(err);
    }
  }

    useEffect(() => {
      fetchUser();
    }, []);

    return (
      <div>
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    );
  };
export default Body;
