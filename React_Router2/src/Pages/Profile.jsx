import React from "react";

function Profile() {
  return (
    <div className="bg-gray-500 h-120 -mt-5">

      <h1 className="text-3xl text-center pt-5">
        Student Profile
      </h1>

      <div className="bg-white rounded-3xl p-10 w-200 ml-90 mt-5 h-100">

        <h2 className="text-3xl">
          👤 Dilip Rahul
        </h2>

        <p className="mt-5 text-xl">
          📧 diliprahul@gmail.com
        </p>

        <p className="mt-3 text-xl">
          🎓 B.Tech - Computer Science
        </p>

        <h3 className="text-2xl mt-3">
          Completed Courses
        </h3>

        <ul className="list-disc ml-10 mt-1 text-lg">
          <li>Java</li>
          <li>React Basics</li>
          <li>SQL</li>
        </ul>

        <h3 className="text-2xl mt-3">
          Skills
        </h3>

        <p className="mt-3 text-lg">
          Java • React • Spring Boot • SQL • Git
        </p>

      </div>

    </div>
  );
}

export default Profile;