
import React from 'react';

const Rating = () => {
    return (
        <div className="bg-linear-to-r from-blue-700 to-purple-700 py-10 mt-10 mb-10">
           <div className='grid grid-cols-5 text-center'>
             <div>
                <h1 className='text-white font-bold text-4xl'>50K+</h1>
                <p className='text-white/70 font-medium'>Active User</p>
             </div>
             <div className="border-l border-white/30"></div>
              <div>
                <h1 className='text-white font-bold text-4xl'>200+</h1>
                <p className='text-white/70 font-medium'>Premium Tools</p>
             </div>
             <div className="border-l border-white/30"></div>
              <div>
                <h1 className='text-white font-bold text-4xl'>4.9</h1>
                <p className='text-white/70 font-medium'>Rating</p>
             </div>
            </div> 
        </div>
    );
};

export default Rating;