import React from "react";

import CourseCard from "../CourseCard/CourseCard";
import Button from "../Button/Button";

import Home from "../../Pages/Home";
import About from "../../Pages/About";
import CourseDetails from "../../Pages/CourseDetails";
import Contact from "../../Pages/Contact";
import Courses from "../../Pages/Courses";
import Profile from "../../Pages/Profile";

import { Link } from "react-router-dom";

import { NavLink } from "react-router-dom";

function Header() {
  return (
    <>
      <div className="flex justify-center items-stretch w-screen">
        <p></p>
        <p className="text-center text-5xl">Student Course Portal</p>
      </div>
      <nav className="flex items-stretch  w-3xl justify-evenly p-5 border-2 rounded-4xl text-white bg-black ml-90">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `p-3  ${isActive ? "bg-red-600 text-black rounded-2xl" : " bg-white text-black rounded-2xl "}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/About"
          className={({ isActive }) =>
            `p-3     ${isActive ? "bg-red-600 text-black rounded-2xl" : " bg-white text-black rounded-2xl "}`
          }
        >
          About
        </NavLink>
        <NavLink
          to="/Contact"
          className={({ isActive }) =>
            `p-3   ${isActive ? "bg-red-600 text-black rounded-2xl" : "bg-white text-black rounded-2xl "}`
          }
        >
          Contact
        </NavLink>
        {/* <NavLink to="/CourseDetails"
            className={({isActive})=> 'p-3 ${ isActive ? "bg-red-600" : " " }'}>CourseDetails</NavLink> */}
        <NavLink
          to="/Courses"
          className={({ isActive }) =>
            `p-3   ${isActive ? "bg-red-600 text-black rounded-2xl" : "bg-white text-black rounded-2xl "}`
          }
        >
          Courses
        </NavLink>
        <NavLink
          to="/Profile"
          className={({ isActive }) =>
            `p-3    ${isActive ? "bg-red-600 text-black rounded-2xl" : " bg-white text-black rounded-2xl"}`
          }
        >
          Profile
        </NavLink>
      </nav>
    </>
  );
}

export default Header;
