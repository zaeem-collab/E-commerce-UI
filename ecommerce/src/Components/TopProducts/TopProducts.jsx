import { FaStar } from 'react-icons/fa'
import Shirt1 from '../../assets/Shirts/Shirt1.png'
import Shirt2 from '../../assets/Shirts/Shirt2.png'
import Shirt3 from '../../assets/Shirts/Shirt3.png'

const TopShirts = [

{
   id: 1,
   img: Shirt1,
   title : "Modern Shirt",
   description : "A stylish light-gray button-down shirt with a modern patch pocket design. Ideal for a smart-casual look, it pairs well with jeans or skirts for everyday wear."
},

{
   id: 2,
   img: Shirt2,
   title : "Western Wear",
   description : "This beige western-style shirt features a relaxed fit with front chest pockets and rolled-up sleeves. Perfect for both outdoor and semi-formal occasions."
},

{
   id: 3,
   img: Shirt3,
   title : "Casual Wear",
   description : "A striped green-and-white casual shirt with a contrasting solid pocket. Comfortable and trendy, it’s great for laid-back outings or weekend hangouts."
},


]

const TopProducts = () => {
  return (
    <div>
      
     <div className='container'>

        {/* Header Section */}
        <div className='text-left mb-24'>

     <p data-aos = "fade-up" className='text-primary text-sm'>Top-Rated Products</p>
     <h1 data-aos = "fade-up" className='font-bold text-3xl'>Best Products</h1>
     <p data-aos = "fade-up" className='text-gray-600 text-xs'>We got the best Products ever introduced in the market.</p>

    </div>
        {/* Body Section */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 md:gap-5 place-items-center gap-20 '>
            {TopShirts.map((data)=> (

             <div
             data-aos = "zoom-in" // working
              className='rounded-2xl bg-white dark:hover:bg-primary/40 dark:bg-gray-800 hover:bg-black/80 hover:text-white relative shadow-xl duration-300 max-w-[300px] hover:cursor-pointer'>
               
               {/* Image Section */}
                <div key={data.id} className='h-[100px] '>

                 <img src={data.img} alt="" className='max-w-[140px] block mx-auto group-hover:scale-105 drop-shadow-md duration-300 transform -translate-y-20 ' />
                </div>

                {/* Details Section */}
                <div className='p-4 text-center'>

                  {/* Star Rating */}
                  <div className='flex items-center justify-center gap-1 w-full'>
                     <FaStar className='text-yellow-500'/>
                     <FaStar className='text-yellow-500'/>
                     <FaStar className='text-yellow-500'/>
                     <FaStar className='text-yellow-500'/>
                  </div>
                  <h1 className='font-bold text-2xl'>{data.title}</h1>
                  <p className='text-gray-500 hover:text-white text-sm line-clamp-2 '>{data.description}</p>
                  <button className='bg-primary text-white rounded-full px-4 py-1 mt-4 hover:bg-orange-500 hover:text-gray-600 hover:font-semibold hover:scale-105'>
                     Order Now
                  </button>
              
                </div>

            </div>

            ))}
        </div>
     </div>

    </div>
  )
}

export default TopProducts
