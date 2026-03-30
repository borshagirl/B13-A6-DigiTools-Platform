
import React from 'react';
import CircleImg from '../../assets/products/Group 5 (2).png'
import PlayImg from '../../assets/products/Play.png'
import BannerImg from '../../assets/products/banner.png'

const Banner = () => {
    return (
        <div className='max-w-6xl mx-auto flex justify-between items-center gap-2 px-2 mt-10'>
           <div className='banner-left space-y-4'>
             <div className='flex items-center w-70 h-9 bg-purple-200 gap-1 p-2 rounded-full'>
                <img src={CircleImg} alt="" />
                <p className='text-purple-700 '>New: AI-Powered Tools Available</p>
            </div>
            <div className='space-y-4'>
                <h1 className='text-5xl font-bold'>Supercharge Your <br /> Digital Workflow</h1>
                <p className='text-gray-500'>Access premium AI tools, design assets, templates, and productivity <br /> software—all in one place. Start creating faster today. <br /> Explore Products</p>
            </div>
            <div className='flex gap-6'>
                <button className='btn btn-primary rounded-full'>Explore Products</button>
                <button className="btn btn-outline text-purple-700 rounded-full"><span><img src={PlayImg} alt="" /></span>Watch Demo</button>
            </div>
           </div>
           <div className='banner-right'>
              <img className='w-110 h-120' src={BannerImg} alt="" />
           </div>
        </div>
    );
};
export default Banner;