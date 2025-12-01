import React from 'react'
import Heading from '../Heading/Heading'
import { TbCircleNumber1Filled,TbCircleNumber2Filled ,TbCircleNumber3Filled ,TbCircleNumber4Filled } from "react-icons/tb";
import { PiPlant } from "react-icons/pi";
import { MdOutlineFactory } from "react-icons/md";
import { SlBadge } from 'react-icons/sl';
import { BsTruck } from 'react-icons/bs';

const Process = () => {

    const renderSteps = steps.map(item => {
        return(
            <div className={`flex-1 basis-[300px] ${item.id % 2 ===0 ? 'md:-mt-100' : ''}`}>
                <span className=' flex rounded-full items-center justify-center w-18 h-18 mx-auto text-7xl text-white bg-zinc-800  outline-[3px] outline-offset-7 outline-zinc-800 outline-dashed mb-5'>{item.number}</span>
                <div className='flex items-center gap-x-5 mt-8'> 
                    <span className='flex justify-center items-center text-3xl bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 rounded-full '>{item.icon}</span>
               

                <div className='flex-1'>
                    <h4 className='text-zinc-800 text-2xl font-bold'>{item.title}</h4>
                    <p className='text-zinc-600 mt-2 '>{item.para}</p>
                </div>
            </div>
          </div>
        )
    })
  return (
   <section>
    <div className='max-w-[1400] mx-auto px-10 py-20'>
        <div className='w-fit mr-auto '>
            <Heading highlight="Our" heading="Process" /> 
        </div>

        <div className='flex flex-wrap gap-y-17 items-center justify-center md:mt-20 mt-10 md:pt-50 '>
            {renderSteps}

        </div>

    </div>
   </section>
  )
}

export default Process

const steps = [
    {
        id:1, 
        number: <TbCircleNumber1Filled />,
        title: 'Sourcing',
        para: 'It is long established fact that a reader ',
        icon: <PiPlant />,
    },
    {
        id:2,
        number: <TbCircleNumber2Filled />,
        title: 'Manufacturing',
        para: 'It is long established fact that a reader ',
        icon: <MdOutlineFactory />,

    },

    {
        id:3,
        number: <TbCircleNumber3Filled />,
        title:'Quality Control',
        para: 'It is long established fact that a reader ',
        icon:  <SlBadge />,
    },
    {
        id:4,
        number: <TbCircleNumber4Filled />,
        title: 'Logistic',
        para: 'It is long established fact that a reader ',
        icon: <BsTruck />,
    },
]
