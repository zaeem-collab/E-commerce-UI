import React from 'react'
import logo from "../../assets/logo.jpg"
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import DarkMode from '../Navbar/DarkMode';

const Menu = [

 {
  id : "1",
  name : "Home",
  link : '/#'
 },

 {
  id : "2",
  name : "Top-Rated",
  link : '/#services'
 },

 {
  id : "3",
  name : "Kids Wear",
  link : '/#'
 },

 {
  id : "4",
  name : "Men's Wear",
  link : '/#'
 },

 {
  id : "5",
  name : "Electronics",
  link : '/#'
 },

]

const DropdownLinks = [

  {
    id : "1",
    name : "Trending Products",
    link : "/#"
  },

  {
    id : "2",
    name : "Top Rated",
    link : "/#"
  },

  {
    id : "1",
    name : "New Arrivals",
    link : "/#"
  },

]

const Navbar = () => {
  return (
    <div className='shadow-md bg-white dark:bg-gray-400 dark:text-white duration-200 relative z-40'>

        {/* Upper Navbar */}

        <div className='bg-primary/40 py-2'>

            <div className='container flex justify-between items-center'>
           
           <div>
         <a href="#" className='font-bold text-2xl sm:text-3xl flex gap-'>
            <img src={logo} alt="logo" className='w-10 ' />
            Shopsy
         </a>
           
        </div>

        {/* Search bar and order button */}

        <div className='flex justify-between items-center gap-4'>

            <div className='relative group hidden sm:block'>
             <input type="text" placeholder='search' className='w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-full border border-gray-300 px-2 py-1 focus:outline-none focus:border-1 focus:border-primary dark:bg-gray-800 dark:border-gray-500'/>

             <IoMdSearch className='text-white group-hover:text-primary absolute top-1/3 -translate-y-1 right-2'/>
             
            </div>

        {/* Order button */}
        <button onClick={()=> alert("Order not Avaliable yet")} className='bg-gradient-to-r from-primary to-secondary transition-all duration-200 py-1 px-4 rounded-full text-white flex items-center gap-3 group'>

          <span className='group-hover:block hidden transition-all duration-200'>Order</span>

          <FaCartShopping className='text-xl text-white cursor-pointer drop-shadow-sm'/>
        </button>

        {/* DarkMode Switch */}
        <div>
          <DarkMode/>
        </div>

        </div>
        </div>    
        </div>

        {/* Lower Navbar */}
        <div>

            <div className='flex justify-center dark:bg-blue-400'>
             <ul className='sm:flex hidden items-center gap-7'>
            { 
              Menu.map((data)=>(

              <li key={data.id}>
              <a href={data.link} className='hover:text-primary px-2 py-2 inline-block duration 200'> {data.name} </a>
              </li>

              ))}

              {/* Simple Dropdown and links */}

              <li className='group relative cursor-pointer'>
                <a href="#" className='flex items-center gap-[2px] py-2'>
                  Trending

                <span>
               <FaCaretDown className='group-hover:rotate-180 transition-all duration-200'/>
                </span>
                </a>

                {/* Drop Down */}

                <div className='absolute z-[999] hidden group-hover:block w-[150px] bg-slate-800 text-white rounded-md p-2'>

                  <ul>
                    {DropdownLinks.map((data)=>(
                    <li key={data.id}>
                      <a href={data.link} className='hover:bg-blue-500 inline-block p-2 w-full rounded-md'>{data.name}</a>
                    </li>

                    ))}

                  </ul>
                </div>

              </li>
            
             </ul>
            </div>

        </div>

    </div>
  )
}

export default Navbar
