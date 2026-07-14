import React from "react";

import { NavLink } from "react-router-dom";
import Courses from "./Courses";
import { useParams } from "react-router-dom";
function Home() {
  const params = useParams();
  1;
  return (
    <div className=" h-120 bg-gray-500 flex justify-evenly -mt-5">
      <img
        src="https://elearning.kisiiuniversity.ac.ke/pluginfile.php/1/theme_enlightlite/slide2image/1782232601/slider%202%20image.png"
        alt="e-learning portal"
        className="w-70 h-70 mt-25 -ml-70 "
      />
      <div className="w-100 mt-5">
        <p className="text-center text-4xl">Student Course Page</p>
        <br />
        <p className="text-center text-2xl">
          Learn React, Java, Spring Boot, DSA and SQL through structured
          courses.{" "}
        </p>
        <br />
        <NavLink
          to="/Courses"
          className="border-2 text-2xl ml-25 p-2  bg-white text-black rounded-2xl"
        >
         Browse Courses
        </NavLink>
        <div className="flex w-200 justify-evenly mt-10 -ml-50">
          <div
            className="w-55 h-40 pt-5 border-2 p-3 rounded-3xl shadow-md
            hover:shadow-xl
            transition"
          >
            <p className="text-lg">⚛ React</p>
            <p className="text-lg">Frontend development</p>
            <p className="text-lg mb-3">Duration 2 months</p>
            <NavLink
              to="/courses/react"
              className="text-lg border-2 p-2 rounded-4xl"
            >
              View Details
            </NavLink>
          </div>
          <div
            className="w-55 h-40 pt-5 border-2 p-3 rounded-3xl shadow-md
            hover:shadow-xl
            transition"
          >
            <p className="text-lg">☕ Java</p>
            <p className="text-lg">Core + Advanced</p>
            <p className="text-lg mb-3">Duration 3 months</p>
            <NavLink
              to="/courses/Java"
              className="text-lg border-2 p-2 rounded-4xl"
            >
              View Details
            </NavLink>
          </div>
          <div
            className="w-55 h-40 pt-5 border-2 p-3 rounded-3xl shadow-md
            hover:shadow-xl
            transition"
          >
            <p className="text-lg">🍃 Spring Boot</p>
            <p className="text-lg">Rest API & Backend</p>
            <p className="text-lg mb-3">Duration 2 months</p>
            <NavLink
              to="/courses/Spring-boot"
              className="text-lg border-2 p-2 rounded-4xl"
            >
              View Details
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
