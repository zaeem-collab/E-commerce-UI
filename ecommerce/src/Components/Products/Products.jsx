import React from 'react'
import { FaStar } from 'react-icons/fa'
import First from '../../assets/Cards/First.jpg'
import Second from '../../assets/Cards/Second.webp'
import Third from '../../assets/Cards/Third.jpg'
import Fourth from '../../assets/Cards/Fourth.jpg'
import Fifth from '../../assets/Cards/Fifth.jpeg'

const CardsData = [

{
  id : 1,
  img : First,
  title: "Women Ethnic",
  rating : 5.0,
  color : "Red",
  aosDelay : "0"
},

{
  id : 2,
  img :Second,
  title: "Women Western",
  rating : 5.0,
  color : "Orange",
  aosDelay : "200"
},

{
  id : 3,
  img : Third,
  title: "Googles",
  rating : 4.2,
  color : "Blue",
  aosDelay : "400"
},

{
  id : 4,
  img : Fourth,
  title: "Printed T-shirt",
  rating : 4.5,
  color : "Brown",
  aosDelay : "600"
},

{
  id : 5,
  img : Fifth,
  title: "Casual Outfit",
  rating : 4.8,
  color : "Yellow",
  aosDelay : "800"
},

]

const Products = () => {

  return (
    <div className='mt-14 mb-12 '>

      <div className='container'>
    {/* Header Section */}
    <div className='text-center max-w-[600px] mb-10 mx-auto'>
     <p data-aos = "fade-up" className='text-primary text-sm'>Top Selling Products for you</p>
     <h1 data-aos = "fade-up" className='font-bold text-3xl'>Products</h1>
     <p data-aos = "fade-up" className='text-gray-400 text-xs'>Lorem ipsum dolor sit, amet consectetur adipisicing.</p>
    </div>
    {/* Body Section */}
    <div>
        <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-3 hover:cursor-pointer'>

      {/* Card Section */}
      {CardsData.map((data)=> (
      
      <div
      data-aos = "fade-up" 
      data-aos-delay = {data.aosDelay}
       key={data.id} className='space-y-3'>

        <img src={data.img} alt="" className='h-[220px] w-[150px] object-cover rounded-md' />

          <div>
           <h3 className='font-semibold'>{data.title}</h3>
           <p className='text-sm text-gray-600'>{data.color}</p>
          </div>

          <div className='flex items-center gap-1'>
          <FaStar className='text-yellow-400'/>
          <span>{data.rating}</span>
          </div>

      </div>

      ))}

        </div>
        {/* View all Buttons */}
        <div className='flex justify-center mt-5'>
        <button className='bg-primary text-white px-4 py-2 rounded-full text-center cursor-pointer hover:bg-orange-500'>View all Products</button>
        </div>

    </div>
    
      </div>

    </div>
  )
}

export default Products
