import React from 'react'
// import Navbar from './Component/Navbar/Navbar.jsx' 
import Home from './Component/Home/Home.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Fruits from './Component/Fruits/Fruits.jsx';
import Dairy from './Component/Dairy/Dairy.jsx';
import SeeFood from './Component/SeeFood/SeeFood.jsx';
import AllProducts from './Component/AllProducts/AllProducts.jsx';
import Layout from './Component/Layout/Layout.jsx';

const App = () => {

  const router = createBrowserRouter([
    {
      path: '/',
      element:< Layout />,
      children: [
       {
          path:'/',
          element: <Home />
        },
    {path: '/fruits',
    element: <Fruits />,
    },
    {path: '/dairy',
    element: <Dairy />,
    },
    {
    path: '/seefood',
    element: <SeeFood/>,
    },
    {
      path: '/allproducts',
      element: <AllProducts />
    },
      ]
    },
    
  ])
  return <RouterProvider  router={router}/>
   
};

export default App;
