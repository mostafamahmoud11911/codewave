import { createContext, useContext, useEffect, useState } from "react";


  const DarkModeContext = createContext(false);

export default function DarkModeProvider(props) {


  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedThemeBtn = localStorage.getItem("theme_btn");

    if (savedThemeBtn !== null) {
      return savedThemeBtn === "true";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    localStorage.setItem("theme_btn", isDarkMode);

    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  // eslint-disable-next-line react/prop-types
  return <DarkModeContext.Provider value={{ isDarkMode, toggleTheme }}>{props.children}</DarkModeContext.Provider>;
}


export const useTheme = () => {
    return useContext(DarkModeContext);
}