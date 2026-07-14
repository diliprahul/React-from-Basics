import React from "react";
import { Link } from "react-router-dom";

function Courses() {
  return (
    <div className="bg-gray-500 -mt-5 h-180">

      <h1 className="text-5xl text-center pt-5">
        Our Courses
      </h1>

      <p className="text-2xl text-center mt-3">
        Explore our programming courses
      </p>

      <div className="grid grid-cols-3 gap-10 p-10">

        <div className="bg-white rounded-3xl p-6 border-2">
          <h2 className="text-3xl">⚛ React</h2>
          <p className="mt-3">Frontend Development</p>
          <p>Duration : 2 Months</p>

          <Link to="/courses/react">
            <button className="border-2 rounded-3xl px-4 py-2 mt-5">
              View Details
            </button>
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2">
          <h2 className="text-3xl">☕ Java</h2>
          <p className="mt-3">Core + Advanced</p>
          <p>Duration : 3 Months</p>

          <Link to="/courses/java">
            <button className="border-2 rounded-3xl px-4 py-2 mt-5">
              View Details
            </button>
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2">
          <h2 className="text-3xl">🍃 Spring Boot</h2>
          <p className="mt-3">REST API Development</p>
          <p>Duration : 2 Months</p>

          <Link to="/courses/springboot">
            <button className="border-2 rounded-3xl px-4 py-2 mt-5">
              View Details
            </button>
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2">
          <h2 className="text-3xl">🛢 SQL</h2>
          <p className="mt-3">Database Management</p>
          <p>Duration : 1 Month</p>

          <Link to="/courses/sql">
            <button className="border-2 rounded-3xl px-4 py-2 mt-5">
              View Details
            </button>
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-6 border-2">
          <h2 className="text-3xl">💻 DSA</h2>
          <p className="mt-3">Problem Solving</p>
          <p>Duration : 3 Months</p>

          <Link to="/courses/dsa">
            <button className="border-2 rounded-3xl px-4 py-2 mt-5">
              View Details
            </button>
          </Link>
        </div>

      </div>

    </div>
  );
}

export default Courses;