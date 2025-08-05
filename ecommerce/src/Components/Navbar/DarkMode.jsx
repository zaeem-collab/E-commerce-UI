import React from 'react';
import Light from '../../assets/Light.jpeg';
import Dark from '../../assets/Dark.jpeg';

const DarkMode = () => {
    
 const [theme, setTheme] = React.useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
 )

 const element = document.documentElement;   // HTML Element

 React.useEffect(()=>{
  
    if(theme === "dark"){
        element.classList.add("dark")
        localStorage.setItem("theme" , "dark")
    }
    else{
        element.classList.remove("dark")
        localStorage.setItem("theme" , "light")
    }

 } , [theme])

  return (
    <div className='relative'>

      <img src={Light} alt=""
       onClick={()=>setTheme(theme === "light" ? "dark" : "light"  )}    
      
      className={`w-12 drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] cursor-pointer transition-all duration-300 absolute right-0 z-10 ${theme === "dark" ? "opacity-0" : "opacity-100"}`}
      />

      <img src={Dark} alt=""
      onClick={()=>setTheme(theme === "light" ? "dark" : "light"  )}    

      className='w-12 drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] cursor-pointer transition-all duration-300 '
      />

    </div>
  );
};

export default DarkMode;
