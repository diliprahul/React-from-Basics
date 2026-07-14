import React from "react";

function Footer() {
  return (
    <footer className="bg-black text-white py-6">
      <div className="text-center">

        <h2 className="text-2xl font-semibold">
          Student Course Portal
        </h2>

        <p className="mt-2">
          © 2025 Student Course Portal. All Rights Reserved.
        </p>

        <div className="flex justify-center gap-10 mt-5 text-lg">
          <p>LinkedIn</p>
          <p>GitHub</p>
          <p>Twitter</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;