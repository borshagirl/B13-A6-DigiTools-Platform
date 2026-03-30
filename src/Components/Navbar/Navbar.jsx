
import React from 'react';
import SoppingCard from '../../assets/products/shopping-cart.png'

const Navbar = () => {
    return (
        <div className='max-w-6xl mx-auto px-2 my-8'>
            <div className="navbar bg-base-100 shadow-md">
  <div className="navbar-start">
    
    <a className="text-2xl font-bold  bg-linear-to-r from-blue-700 to-purple-700 bg-clip-text text-transparent">DigiTools</a>
  </div>
  <div className="navbar-center hidden md:flex">
    <ul className="menu menu-horizontal font-semibold px-1">
      <li><a>Products</a></li>
      <li><a>Features</a></li>
      <li><a>Pricing</a></li>
      <li><a>Testimonials</a></li>   
      <li><a>FAQ</a></li>
    </ul>
  </div>
  <div className="navbar-end font-semibold gap-4">
    <img src={SoppingCard} alt="" />
    <a>Login</a>
    <a className="btn btn-primary p-4 rounded-full">Get Started</a>
  </div>
</div>
        </div>
    );
};

export default Navbar;