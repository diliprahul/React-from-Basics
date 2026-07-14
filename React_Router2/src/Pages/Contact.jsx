import React from "react";

function Contact() {
  return (
    <div className=" h-120 bg-gray-500 -mt-5">
      <h1 className="text-4xl ml-170">Contact page</h1>
      <p className="text-2xl ml-120 mt-3">
        Have questions or suggestions? We'd love to hear from you.
      </p>
      <form className="ml-70 text-lg  bg-gray-50 p-7 rounded-3xl mr-50">
        <label htmlFor="Name">Name : </label>
        <input type="text" placeholder="Enter Name" className="border-b-2" />
        <br />
        <label htmlFor="Name">Email : </label>
        <input type="email" placeholder="Enter Mail" className="border-b-2" />
        <br />
        <label htmlFor="Name">Subject : </label>
        <input type="text" placeholder="Enter Subject" className="border-b-2" />
        <br />
        <label htmlFor="Name">Message : </label>
        <input
          type="text"
          placeholder="Enter Message"
          className="border-b-2 w-200"
        />
        <br />
        <button type="button" className="ml-100 p-2 rounded-3xl mt-5 border-2">
          Send Message
        </button>
      </form>
      <div className="flex justify-evenly mt-10 w-300 ml-30">
        <p className="bg-white p-3 rounded-3xl">
        📧 support@studentcourseportal.com</p>
        <p className="bg-white p-3 rounded-3xl">📞 +91 98765 43210</p>
        <p className="bg-white p-3 rounded-3xl">📍 Bangalore, India</p>
      </div>
    </div>
  );
}

export default Contact;
