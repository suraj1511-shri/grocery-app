 import React from 'react'
 import Heading from '../Heading/Heading';
 import FruitsCat from '../../assets/fruits-and-veggies.png';
 import DairyCat from '../../assets/dairy-and-eggs.png';
 import SeeFoodCat from '../../assets/meat-and-seafood.png';
import { Link } from 'react-router-dom';
 
 const Category = () => {

    const renderCards = Caategory.map(card=>{
        return (
            // card 
            <div className='flex-1 basis-[300px] ' key={card.id}>
                <div className=' w-full min-h-[30vh] relative -mb-10'>
                    {/* card image  */}
                    <img src={card.image}  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 md:w-full h-auto object-contain"/>
                    </div>

                     {/* card content  */}
                    <div className='bg-zinc-100 pt-17 p-8 rounded-xl '>
                        <h3 className='text-3xl text-zinc-800 font-bold'>{card.name}</h3>
                        <p className='text-zinc-500 mt-3 mb-9 '>{card.description}</p>
                        < Link to={card.path}className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-6 py-3  
                        rounded-lg md:text-lg text-md  hover:scale-105 hover:to-orange-600 transition-all duration-200 cursor-pointer mt-5'>
                        See All</Link>
                    </div>


            </div>
        )
    })

    



   return (
    <section>
     <div className='max-w-[1400px] mx-auto px-10 py-20'>
        <Heading highlight ="Shop" heading="by category" />

        {/* category card  */}
        <div className='flex flex-wrap gap-8 md:mt-15  '>
            {renderCards}

        </div>
        
       </div>
     </section>
   )
 };
 
 export default Category;


 const Caategory = [
    {
        id: 1,
        name: 'Fruits & Vegetables',
        description: 'Fresh and organic fruits and vegetables to delivers',
        image: FruitsCat,
        path: '/fruits',
    },
    {
        id: 2,
        name: 'Meet & SeaFood',
        description: 'high-quality meat and seafood products',
        image: SeeFoodCat,
        path:'/seefood',
    },
     {
        id: 3,
        name: 'Dairy & Eggs',
        description: 'Fresh dairy products and eggs',
        image: DairyCat,
        path:'/dairy',
    },
 ]
 