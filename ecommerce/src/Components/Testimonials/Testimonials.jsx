import React from 'react';
import One from '../../assets/Review/One.avif'
import Two from '../../assets/Review/Two.avif'
import Three from '../../assets/Review/Three.webp'
import Four from '../../assets/Review/Four.avif'
import Five from '../../assets/Review/Five.avif'
import Slider from 'react-slick';


const TestimonialData = [

{
  id : 1,
  name : "Victor",
  text : "I've ordered from dozens of online stores, but this one truly stands out. The product quality exceeded my expectations and shipping was super fast. Customer service even followed up to make sure I was happy with my order—impressive!",
  img: One
},
{
  id : 2,
  name : "William",
  text : "I’ve been a repeat customer for over 6 months now, and every time, the service is flawless. Reliable delivery, secure packaging, and great prices. It’s rare to find this level of consistency online!",
  img: Two
},
{
  id : 3,
  name : "Jared",
  text : "From the user-friendly website to the exceptional customer service, everything was top-notch. What impressed me the most was the attention to detail—my package arrived perfectly packed and right on time. Keep it up!",
  img: Three
},
{
  id : 4,
  name : "Sophia",
  text : "I ordered a few beauty and lifestyle items and was thrilled with the quality. The support team was quick to respond to my queries and helped track my shipment in real-time. Will definitely be shopping again soon!",
  img: Four
},
{
  id : 5,
  name : "Lisa",
  text : "Absolutely loved my shopping experience! The website is easy to navigate, and the items arrived exactly as described. I even got a cute thank-you note inside the package, which made it feel so personal. Highly recommended!",
  img: Five
},


]

const Testimonials = () => {

var settings = {
  dots: true,
  arrows: false,
  infinite: true,
  speed: 500,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  cssEase: "linear",
  pauseOnHover: true,
  pauseOnFocus: true,
    responsive: [
    {
      breakpoint: 10000,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true
      }
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        initialSlide: 2
      }
    },

    {
      breakpoint: 640,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      }
    }

  ]
};

  return (
    <div className='mb-10 py-10'>
      <div className='container'>
        {/* Header Section */}
        <div className='text-center max-w-[600px] mb-10 mx-auto'>
          <p data-aos="fade-up" className='text-primary text-sm'>What our Customers are Saying</p>
          <h1 data-aos="fade-up" className='font-bold text-3xl'>Testimonials</h1>
          <p data-aos="fade-up" className='text-gray-400 text-xs'>These products exceeded my expectations in both quality and value.</p>
        </div>
        {/* Testimonials Section */}
     
        <div data-aos = 'zoom-in' >
          <Slider {...settings}>
            {TestimonialData.map((data)=>(
              <div className='my-6'>

              <div key={data.id} className='flex flex-col gap-4 mx-4 py-8 px-6 rounded-xl shadow-lg bg-primary/10 dark:bg-gray-800 relative'>

                <div className='mb-4'>
                  <img src={data.img} alt="" className='w-20 h-20 rounded-full ' />
                </div>

                <div className='flex flex-col items-center gap-4'>
                  <div className='space-y-3'>
                    <p className='text-xs text-gray-500'>{data.text}</p>
                  <h1 className='text-xl font-bold text-black/80 dark:text-light'>{data.name}</h1>
                  </div>
                  
                </div>
                <p className='text-black/20 text-9xl font-serif absolute top-0 right-0'>,,</p>
               </div>

              </div>

               

            ))}

          </Slider>
        </div>

      </div>
    </div>
  );
};

export default Testimonials;
