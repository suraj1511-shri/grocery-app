import React from 'react'
import { IoIosArrowForward } from 'react-icons/io';

const Footer = () => {
  return (
    <footer className=' bg-zinc-100 p-20'>
       <div className='flex flex-wrap gap-y-10 max-w-[1400px] mx-auto py-20'>
         <div className='flex-1 basis-[300px]'>
             {/* logo */}
        <a href="#" className='text-2xl font-bold'> 
            Gr<span className='text-orange-500 uppercase'>O</span>cify 
        </a>

        <p className='text-zinc-600 mt-6 max-w-[300px]'>
            Bread for a high content of benificial substance. Our  product are all fresh and healthy.
            </p>
            <p className='text-zinc-800 mt-6'>
                2025 &copy; all Rights Resevred.
            </p>
        </div>

        <ul className='flex-1'>
            <li className='mt-6'>
                <h5 className='text-zinc-800 text-2xl font-bold'>Company</h5>
            </li>
            <li className='mt-6'>
                <a href="#" className='text-zinc-800 hover:text-orange-500'>About</a>
            </li>
             <li>
                <a href="#" className='text-zinc-800 hover:text-orange-500'>FAQ</a>
            </li>

        </ul>

        <ul className='flex-1'>
            <li className='mt-6'>
                <h5 className='text-zinc-800 text-2xl font-bold'>Support</h5>
            </li>
            <li className='mt-6'>
                <a href="#" className='text-zinc-800 hover:text-orange-500'>Support Center</a>
            </li>
             <li>
                <a href="#" className='text-zinc-800 hover:text-orange-500'>Feedback</a>
            </li>
            <li >
                <a href="#" className='text-zinc-800 hover:text-orange-500'>Contact Us</a>
            </li>

        </ul>

        <div className='flex-1'>
            <h5 className='text-zinc-800 text-2xl font-bold mt-6'>Stay Connected</h5>
            <p className='mt-5 text-zinc-600'>
            Qestion or Feedback? <br/>
            we'd love to hear from you.
            </p>

            <div className='flex bg-white p-1 rounded-lg mt-6 '>
                <input type="email" name="email" id="email"  autoComplete='off' placeholder='Email address' className='h-[5vh] pl-4 flex-1 focus:outline-none'/>
                <button className='bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-white text-2xl hover:to-orange-600 cursor-pointer'> 
                    <IoIosArrowForward />
                </button>
            </div>
        </div>
        </div>
    </footer>
  )
};

export default Footer;
