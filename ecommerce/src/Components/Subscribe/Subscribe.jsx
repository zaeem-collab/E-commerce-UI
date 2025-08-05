import React from 'react'
import orange from '../../assets/Orange/orange.jpg'

const OrangeImg = {

backgroundImage : `url(${orange})`,
backgroundPosition : 'center',
backgroundRepeat : 'no-repeat',
backgroundSize : 'cover',
height : "100%",
width : '100%'

}

const Subscribe = () => {
  return (
    <div data-aos = 'zoom-in' className='mb-20 text-white bg-gray-100 dark:bg-gray-800' style={OrangeImg}>
        <div className='container backdrop-blur-sm py-10'>
         <div className='max-w-xl mx-auto'>
          <h1 className='text-2xl sm:text-4xl !text-center sm:text-left font-semibold'>Get Notified About New Products</h1>
          <input type="text" placeholder='Enter your email' className='w-full px-3 py-2 rounded-lg mt-6' data-aos = 'fade-up' />
         </div>
        </div>
      
    </div>
  )
}

export default Subscribe
