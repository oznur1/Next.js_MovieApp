"use client";

import { useEffect, useState } from "react";
import { CiDark, CiLight } from "react-icons/ci";
import { useTheme } from "next-themes";

const ThemeComp = () => {
  const [mounted, setMounted] = useState(false);
  const { systemTheme, theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true); 
  }, []);

  if (!mounted) return null; 

  const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <div>
      {currentTheme === "dark" ? (
        <CiLight
          size={24}
          className="cursor-pointer"
          onClick={() => setTheme("light")}
        />
      ) : (
        <CiDark
          size={24}
          className="cursor-pointer"
          onClick={() => setTheme("dark")}
        />
      )}
    </div>
  );
};

export default ThemeComp;


