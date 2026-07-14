import React from "react";
import { useParams } from "react-router-dom";

function CourseDetails() {

  const { id } = useParams();

  return (
    <div className="bg-gray-500 h-120 -mt-5">

      <h1 className="text-5xl text-center pt-5">
        Course Details
      </h1>

      <div className="bg-white rounded-3xl p-10 w-200 ml-70 mt-10">

        <h2 className="text-4xl capitalize">
          {id}
        </h2>

        <p className="mt-5 text-xl">
          Duration : 2 Months
        </p>

        <p className="mt-3 text-xl">
          Instructor : Hitesh Choudhary
        </p>

        <h3 className="text-2xl mt-5">
          Topics Covered
        </h3>

        <ul className="list-disc ml-10 mt-3 text-lg">
          <li>Introduction</li>
          <li>Components</li>
          <li>Hooks</li>
          <li>Projects</li>
        </ul>

        <button
          className="border-2 rounded-3xl px-6 py-2 mt-8"
        >
          Enroll Now
        </button>

      </div>

    </div>
  );
}

export default CourseDetails;