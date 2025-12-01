import React from 'react'
import Heading from '../Heading/Heading.jsx';
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import  Basket from '../../assets/basket-full-vegetables.png';


const Value = () => {

    const leftValue = values.slice(0 ,2).map(item=>{
        return (
            <div key={item.id} className='flex md:flex-row-reverse items-center gap-7 '>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 t0-orange-500 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>

                <div className='md:text-right'> 
                    <h3 className='text-3xl text-zinc-800 font-bold mt-4'>{item.title}</h3>
                    <p className=' text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })

      const rightValue = values.slice(2).map(item=>{
        return (
            <div key={item.id} className='flex items-cente gap-7 '>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 t0-orange-500 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>

                <div> 
                    <h3 className='text-3xl  text-zinc-800 font-bold mt-4'>{item.title}</h3>
                    <p className=' text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })



  return (
    <div className='max-w-[1400px] mx-auto px-10 py-20'>
        <Heading highlight ="Our" heading="Value " />


        <div className='flex md:flex-row flex-col gap-15 md:gap-5 mt-15'>
            {/* left value  side */}
            <div className='md:min-h-100 gap-15 flex flex-col  justify-between' >
                {leftValue}
            </div> 
            <div className='md:flex w-1/2  hidden '>
                <img src={Basket} />
            </div>

            {/* right side  value  cards */}

            <div className='md:min-h-100  gap-15 flex flex-col justify-between'> {rightValue}</div>

        </div>
      
    </div>
  )
};

export default Value;


const values = [
    {
        id: 1,
        title: 'Trust',
        para: "We prioritize building trust with our customers through transparent practices and reliable service.",
        icon: <FaHeart />
    },
    {
        id: 2,
        title: 'Always Fresh',
        para: "Our products are sourced daily to ensure maximum freshness and quality for our customers.",
        icon: <FaLeaf/>
    },
    {
        id: 3,
        title: 'Food Safety',
        para: "We adhere to strict food safety standards to ensure the health and well-being of our customers.",
        icon: <FaShieldAlt/>
    },
     {
        id: 4,
        title: '100% Organic',
        para: "We are committed to providing products that are certified organic and free from harmful chemicals.",
        icon: <FaSeedling/>
    },
]
