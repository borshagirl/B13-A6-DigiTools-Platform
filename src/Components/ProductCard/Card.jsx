
import React, { useState } from 'react';
import { Check } from 'lucide-react';

import { FaFileAlt, FaPaintBrush, FaPenNib, FaShareAlt, FaTasks, FaMagic, FaGlobe, FaImages, FaVideo, FaRobot } from "react-icons/fa";
import { toast } from 'react-toastify';

const iconMap = {
  FaFileAlt: <FaFileAlt />,
  FaPaintBrush: <FaPaintBrush />,
  FaPenNib: <FaPenNib />,
  FaShareAlt: <FaShareAlt />,
  FaTasks: <FaTasks />,
  FaMagic: <FaMagic />,
  FaGlobe: <FaGlobe />,
  FaImage: <FaImages />,
  FaVideo: <FaVideo />,
  FaRobot: <FaRobot />
};

const Card = ({product, adCards, setAdCards}) => {
    const [isAddedCard, setIsAddedCard] = useState(false);

    const handleBuyNow = () => {
        setIsAddedCard(true);

        const isFound = adCards.find((f) => f.id === product.id)
        
        if(isFound) {
          toast.error("Item already in card")
          return;
        }

        setAdCards([...adCards, product])
        toast.success("Item added to Card")
    }

    return (
        <div>
            <div>
                      <div className='h-110 border border-gray-300 px-2 
                         pt-6 pb-2 rounded-md shadow-md overflow-hidden space-y-3'>
                            <div className='flex justify-between'>
                             <div className='p-4 text-3xl border border-gray-200 rounded-full'>
                                {iconMap[product.icon] || <FaFileAlt />}
                             </div>
                             <p className={` w-22 h-8 text-center px-1 py-1 -mt-5 
                             rounded-full text-sm ${
                               product.tag === 'best seller'
                                 ? 'bg-amber-100 text-amber-700'
                                 : product.tag === 'popular'
                                 ? 'bg-purple-100 text-purple-700'
                                 : 'bg-green-100 text-green-700'
                              }`}>
                               {product.tag}
                             </p>
                           </div>
                           <div className='space-y-3'>
                             <p className='text-2xl font-bold'>{product.name}</p>
                             <p className='text-gray-500'>{product.description}</p>
                             <div className='flex items-center'>
                                <p className='text-2xl font-bold'>${product.price}</p>
                                <p className='text-gray-500 font-semibold'>/{product.period}</p>
                             </div>
                             <p className='text-xl font-semibold'>{product.tagType}</p>
                             <ul>
                                {product.features.map((feature, index) => (
                                    <li key={index} className='flex items-center gap-2 text-sm text-gray-500'>
                                    <Check className='w-4 h-4 text-green-500 shrink-0'/>
                                    <span>{feature}</span>  
                                    </li>
                                ))}
                             </ul>
                             <button onClick={handleBuyNow} 
                                className='btn btn-primary w-full rounded-full'>
                                {isAddedCard ? "Added to Card" : "Buy Now"}
                                </button>
                           </div>
                      </div>
            </div>
        </div>
    );
};

export default Card;