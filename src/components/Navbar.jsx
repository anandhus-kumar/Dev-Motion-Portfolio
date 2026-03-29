import React, { useState } from "react";
import { motion } from "motion/react";
import { a } from "motion/react-client";
import { Menu, Moon, Sun, X } from "lucide-react";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];

  const lightColors = {
    navBg: "bg-linear-to-br from-orange-200 to-white",
    btnGrad: "bg-gradient-to-br from-orange-300 to-gray-100 ",
    textPrimary: "text-gray-900",
    textSecondary: "text—gray-800",
    textHover: "text-orange-500",
    textActive: "text-orange-600",
    indicator: "from-orange-500 to-amber-500",
    button: "from-orange-500 to-amber-500",
  };
  const darkColors = {
    navBg: "bg-gradient-to-r from-gray-700 to-black",
    btnGrad: "dark:bg-gradient-to-br dark:from-gray-500 dark:to-gray-900 ",
    textPrimary: "text-white",
    textSecondary: "text—gray-300",
    textHover: "text-orange-400",
    textActive: "text-orange-400",
    indicator: "from-orange-500 to-amber-500",
    button: "from-orange-500 to-amber-500",
  };

  const color = darkMode ? darkColors : lightColors;

  function handleNavClick(itemname) {
    setActiveSection(itemname.toLowerCase());
  }

  return (
    <div className="flex justify-center w-full fixed z-50 mt-4">
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`flex items-center justify-center ${color.navBg} backdrop-blur-lg rounded-2xl px-4 lg:px-8 py-2 shadow-lg`}
      >
        <div className="flex items-center justify-between w-full space-x-6 lg:space-x-8">
          <motion.a
            href="/"
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-center space-x-2"
          >
            <span className={`text-xl font-bold ${color.textPrimary}`}>
              Dev <span className="text-orange-500">Nexus </span>
            </span>
          </motion.a>
          <div className=" hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => handleNavClick(item.name)}
                className="relative"
              >
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={` inline-block font-medium transition-colors duration-300
                  ${activeSection === item.name.toLowerCase() ? color.textActive : `${color.textSecondary} hover:text-orange-500`}`}
                >
                  {item.name}
                </motion.span>
              </a>
            ))}
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={toggleDarkMode}
          className="cursor-pointer ml-3 w-8 h-8 aspect-square rounded-full bg-gradient-to-br from-orange-300 to-gray-100 dark:bg-gradient-to-br dark:from-gray-500 dark:to-gray-900 
          flex items-center justify-center "
        >
          {" "}
          {darkMode ? <Sun /> : <Moon />}
        </motion.button>

        {/* Mobile menu  */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={` lg:hidden p-2 rounded-full w-8 h-8 aspect-square flex items-center justify-center ${color.btnGrad} ml-3`}
        >
          {isMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </motion.button>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`absolute top-full  left-0 right-0 mt-2 lg:hidden
               ${darkMode ? "bg-gray-900/95 border-gray-700" : "bg-white/95 border-gray-200 "} backdrop-blur-lg rounded-xl shadow-lg border `}
          >
            <div className="px-4 py-3 space-y-2 ">
              {navItems.map((item) => (
                <a
                  href={item.link}
                  key={item.name}
                  onClick={() => handleNavClick(item.name)}
                  className="block"
                >
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`  text-center font-medium transition-colors duration-300
                  ${activeSection === item.name.toLowerCase() ? color.textActive : `${color.textSecondary} hover:text-orange-500`}`}
                  >
                    {item.name}
                  </motion.div>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </motion.nav>
    </div>
  );
};

export default Navbar;
