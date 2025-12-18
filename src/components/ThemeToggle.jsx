import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

function ThemeToggle() {
    const[IsDarkMode, setIsDarkMode] = useState(false);
    const toggleTheme = () => {
        if(IsDarkMode) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');  
        }
        setIsDarkMode(!IsDarkMode);
    }

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme');
        if(storedTheme === 'dark') {
            setIsDarkMode(true);
            document.documentElement.classList.add('dark');
        } else{
            setIsDarkMode(false);
            document.documentElement.classList.remove('dark');
        }
    },[]);                

  return (
    <button 
        onClick={toggleTheme} 
        className={cn("fixed max-sm:hidden top-5 right-5 z-50 p-2 rounded-full transition-colors duration-300",
            "focus:outlin-hidden"
        )}
        aria-label={IsDarkMode ? "Switch to light mode" : "Switch to dark mode"}
    >
        {
            IsDarkMode 
            ? <Sun className="h-6 w-6 text-yellow-300"/> 
            : <Moon className="h-6 w-6 text-blue-300" />
        }
    </button>
  )
}

export default ThemeToggle; 