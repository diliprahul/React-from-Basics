import React from "react";

function About() {
  return (
    <div className=" h-120 bg-gray-500 pl-20 pt-10 pr-50 -mt-5">
        <h1 className="text-5xl font-bold text-center -mt-10">
    About Us
</h1>

<p className="text-center mt-3">
    Learn more about Student Course Portal
</p>
      <div className="bg-white
rounded-xl
shadow-md
p-10
max-w-5xl
mx-auto">
        <h2 className="text-2xl">About Student Course Portal</h2>
      <p>
        Student Course Portal is a learning platform designed to help students
        access structured programming courses in one place. It provides an
        easy-to-use interface for exploring courses and understanding different
        technologies.
      </p>
       <h2 className="text-2xl">Our Mission</h2>
      <p>
        Our mission is to make learning programming simple and organized by providing beginner-friendly course information and a clean user experience..
      </p>
       <h2 className="text-2xl">What we offer</h2>
       <ul  className="list-disc">
        <li className="ml-10">React Development</li>
        <li className="ml-10">Java Programming</li>
        <li className="ml-10">Spring Boot</li>
        <li className="ml-10">SQL</li>
        <li className="ml-10">Data Structures & Algorithms</li>
       </ul>
      </div>
    </div>
  );
}

export default About;
