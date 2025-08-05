import React from 'react'
import Image1 from '../assets/Shopping/Image1.png'
import Image2 from '../assets/Shopping/Image2.png'
import Image3 from '../assets/Shopping/Image3.png'
import Slider from 'react-slick'

const ImageList = [

{
  id : 1,
  img: Image1,
  title: "30% off on all women's wear",
   description : "Take advantage of a 30% discount on our entire collection of women's clothing. Limited-time offer."
 
},

{
  id : 2,
  img: Image2,
  title: "Up to 50% off on all men's wear",
 description : "Enjoy exclusive discounts of up to 50% on premium men's apparel. Shop now while the offer lasts."
 
},

{
  id : 3,
  img: Image3,
  title: "70% off on all Products Sale",
  description : "Unbeatable Deals Await! Enjoy up to 70% off across all products — no exceptions. This is your chance to save big before it's gone!"

},

]

const Hero = () => {
 
  var settings = {
  dots: false,
  arrows: false,
  infinite: true,
  speed: 800,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  cssEase: "ease-in-out",
  pauseOnHover: false,
  pauseOnFocus: true,
  // slidesToShow: 1,
  // slidesToScroll: 1,

};


  return (
    <div className='relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-100 flex justify-center items-center dark:bg-gray-950 dark:text-white'>
      
      {/* Background Pattern */}
      <div className='w-[700px] h-[700px] bg-primary/40 absolute -top-1/2 right-0 rotate-45 rounded-3xl -z-9'></div>
      
      {/* Shopping Section */}
      <div className='pb-8 sm:pb-0 w-full'>

        <Slider {...settings}>

            {ImageList.map((data)=> (

            <div key={data.id}> 

         <div className='grid grid-cols-1 sm:grid-cols-2 '>

          {/* content Section */}
          <div className='flex flex-col justify-center text-center order-2 sm:order-1 sm:text-left gap-4 pt-10 sm:pt-0 relative z-10'>

          <h1
          data-aos = "fade-up"
          data-aos-duration = "500"
          data-aos-once = "true"
           className='text-4xl sm:text-5xl lg:text-6xl font-bold'>{data.title}</h1>

          <p className='text-sm'
          data-aos = "fade-up"
          data-aos-duration = "500"
          data-aos-delay = "100">
          {data.description}
          </p>

          <div
          data-aos = "fade-up"
          data-aos-duration = "500"
          data-aos-delay = "300"
          >
          <button className='bg-gradient-to-r from-primary to-secondary hover:scale-105 text-white py-2 px-4 rounded-full'>Order Now</button>
         </div>
         </div>
         

        {/* Image Section */}
        <div className='order-1 sm:order-2'>

            <div className='relative z-10'
            
            data-aos = "fade-up"
            data-aos-duration = "500"
            data-aos-delay = "300"
            >

          <img src={data.img} alt="" className='w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] sm:scale-105 lg:scale-120 object-contain mx-auto '/>
            </div>

        </div>
    
        </div>
        </div>

            ))}
        
        </Slider>
      </div>

    </div>
  )
}

export default Hero
