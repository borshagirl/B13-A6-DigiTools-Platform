
import React from 'react';
import { FaFacebook } from 'react-icons/fa';
import { RiInstagramFill } from 'react-icons/ri';
import xImg from '../../assets/products/Vector.png'

const Footer = () => {
    return (
        <div>
            <footer className='bg-neutral text-neutral-content p-10 mb-10'>
               <div className='max-w-6xl mx-auto'>
                <div className="footer sm:footer-horizontal ">
                  <nav>
                  <h6 className="footer-title text-3xl font-bold text-white">DigiTools</h6>
                  <p>Premium digital tools for creators, <br /> professionals, and businesses. Work smarter <br /> with our suite of powerful tools.</p>
                </nav>
                <nav>
                  <h6 className="footer-title text-xl font bold">Product</h6>
                  <a className="link link-hover">Feature</a>
                  <a className="link link-hover">Pricing</a>
                  <a className="link link-hover">Templates</a>
                  <a className="link link-hover">Integrations</a>
                </nav>
                <nav>
                  <h6 className="footer-title text-xl font bold">Company</h6>
                  <a className="link link-hover">About</a>
                  <a className="link link-hover">Blog</a>
                  <a className="link link-hover">Careers</a>
                  <a className="link link-hover">Press</a>
                </nav>
                <nav>
                  <h6 className="footer-title text-xl font bold">Resources</h6>
                  <a className="link link-hover">Documentation</a>
                  <a className="link link-hover">Help Center</a>
                  <a className="link link-hover">Community</a>
                  <a className="link link-hover">Contact</a>
                </nav>
                <nav>
                  <h6 className="footer-title text-xl font bold">Resources</h6>
                  <div className='flex gap-2'>
                    <div className='w-10 h-10 bg-white rounded-full flex items-center justify-center'>
                    <p className='text-black text-center text-2xl'><RiInstagramFill /></p>
                  </div>

                   <div className='w-10 h-10 bg-white rounded-full flex items-center justify-center'>
                    <p className='text-black text-center text-2xl'><FaFacebook /></p>
                  </div>

                   <div className='w-10 h-10 bg-white rounded-full flex items-center justify-center'>
                    <img className='text-black text-center text-2xl' src={xImg} alt="" />
                  </div>
                  </div>
                </nav>
               </div>

                <div className="border-t mt-20 my-8"></div>

                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                <p>© 2026 DigiTools. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <a className="link link-hover">Privacy Policy</a>
                    <a className="link link-hover">Terms of Service</a>
                    <a className="link link-hover">Cookies</a>
                </div>
            </div>
               </div>
                
            </footer>
        </div>
    );
};

export default Footer;