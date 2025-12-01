import React from 'react'
import Grocery from '../../assets/grocery.png'
import Button from '../Button/Button.jsx'

const Hero = () => {
  return (
    <section>
        <div className='min-h-screen max-w-[1400] mx-auto px-10 flex md:flex-row flex-col items-center md:pt-25 pt-35' >
            {/* Hero content  */}
            <div className='flex-1'>
            <span className='bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full '>Export Best Quality</span>
            <h1 className='md:text-7xl/20 text-5xl/14 font-black mt-4'>
                Tasty Organic <span className='text-orange-400'>Fruit</span> & <span className='text-orange-400'>Vegetables</span><br/>in Your City 
            </h1>
            <p className='text-zinc-600 md:text-lg text-md  max-w-[530px] mt-5'>
                Bred for a high Content of benificial nutrients and anti-oxidants.
            </p>
            <Button content=" Shop Now"/>
                
            </div>

            {/* hero image */}
            <div className='w-full max-w-[700px] mx-auto'>
                <img src={Grocery} alt="hero image" />
            </div>
        </div>

    </section>
  )
};

export default Hero;
