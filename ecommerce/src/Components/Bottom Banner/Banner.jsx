import React from 'react'
import Image4 from '../../assets/Shopping/Image4.jpeg'
import { GrSecure } from 'react-icons/gr'
import { IoFastFood } from 'react-icons/io5'
import { GiFoodTruck } from 'react-icons/gi'

const Banner = () => {
  return (
    <div className='min-h-[550px] flex justify-center items-center py-12 sm:py-0'>

      <div className='container'>
        
       <div className='grid grid-cols-1 sm:grid-cols-2 items-center gap-6'>
          {/* Image Section */}
           <div data-aos = "zoom-in">
            
            <img
            src={Image4}
            alt=""
            style={{ filter: 'drop-shadow(-10px 10px 12px rgba(0,0,0,1))' }}
            className='max-w-[400px] max-h-[350px] mx-auto w-full object-cover'
            />

           </div>
          {/* Detail Section */}
          <div className='flex flex-col gap-6'>
          <h1 data-aos = "fade-up" className='font-bold text-3xl sm:text-4xl'>Sale up to 50% Off</h1>
          <p data-aos = "fade-up" className='text-gray-600 '>Enjoy massive discounts with our Sale – Up to 50% Off on a wide range of products! Whether you're updating your wardrobe or upgrading your space, now's the perfect time to save. Hurry—these deals won’t last long!</p>
          <div className='flex flex-col gap-4'>

          <div data-aos = "fade-up" className='flex items-center gap-4'>
            <GrSecure className='h-12 w-12 rounded-full bg-violet-100 dark:bg-violet-300 p-4 text-4xl'/>
            <p className=''>Quality Products</p>
          </div>

          <div data-aos = "fade-up" className='flex items-center gap-4' >
            <IoFastFood className='h-12 w-12 rounded-full bg-orange-100 dark:bg-orange-300 p-4 text-4xl '/>
            <p className=''>Fast Delivery</p>
          </div>

          <div data-aos = "fade-up" className='flex items-center gap-4' >
            <GiFoodTruck className='h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-300 p-4 text-4xl'/>
            <p className=''>Easy Payment Method</p>
          </div>
          
          <div data-aos = "fade-up" className='flex items-center gap-4' >
            <GiFoodTruck className='h-12 w-12 rounded-full bg-green-100 dark:bg-green-300 p-4 text-4xl'/>
            <p className=''>Get Offers</p>
          </div>

          </div>

        </div>
       </div>
      </div>

    </div>
  )
}

export default Banner
