import React from 'react'
import Banner from '../Banner/Banner';
import CategoryPage from '../CategoryPage/CategoryPage';
import BgSeefood from'../../assets/seafood-banner.jpg'

const SeeFood = () => {
  return (
    <div>
     < CategoryPage title="Seafood & Meet" bgImage={BgSeefood} categories={'SeeFood'}/>
    </div>
  )
};

export default SeeFood;
