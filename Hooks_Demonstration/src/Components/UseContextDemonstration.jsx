import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

function Navbar() {
  const { theme, changeTheme } = useContext(ThemeContext);

  return (
    <div
      className={`flex justify-between items-center p-5 ${
        theme === "light"
          ? "bg-gray-100 text-black"
          : "bg-gray-800 text-white"
      }`}
    >
      <h2 className="text-2xl font-bold">Navbar</h2>

      <button
        onClick={changeTheme}
        className={`px-4 py-2 rounded-lg transition ${
          theme === "light"
            ? "bg-gray-800 text-white hover:bg-black"
            : "bg-white text-black hover:bg-gray-200"
        }`}
      >
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>
    </div>
  );
}

function Home() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`h-[70vh] flex flex-col justify-center items-center ${
        theme === "light"
          
          ? "bg-gray-900 text-white"
          :"bg-white text-black"
      }`}
    >
      <h1 className="text-4xl font-bold mb-4">
        Welcome to React
      </h1>

      <h2 className="text-2xl mb-3">
        Current Theme : {theme}
      </h2>

      <p className="text-lg">
        This component accessed the theme using useContext.
      </p>
    </div>
  );
}

function Footer() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`text-center p-5 ${
        theme === "light"
          ? "bg-gray-300 text-black"
          : "bg-black text-white"
      }`}
    >
      <h2 className="text-xl font-semibold">
        Footer - Theme : {theme}
      </h2>
    </div>
  );
}

function UseContextDemonstration() {
  const [theme, setTheme] = useState("light");

  const changeTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      <div
        className={`min-h-screen ${
          theme === "light"
            ? "bg-white"
            : "bg-gray-900"
        }`}
      >
        <Navbar />
        <Home />
        <Footer />
      </div>
    </ThemeContext.Provider>
  );
}

export default UseContextDemonstration;