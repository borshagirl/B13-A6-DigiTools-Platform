
import React from 'react';
import { Check } from 'lucide-react';

import { FaFileAlt, FaPaintBrush, FaPenNib, FaShareAlt, FaTasks, FaMagic, FaGlobe, FaImages, FaVideo, FaRobot } from "react-icons/fa";
import { FiLayers } from 'react-icons/fi';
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


const AdCard = ({adCards, setAdCards}) => {
    // console.log(adCards);

    const totalPrice = adCards.reduce((sum, item) => sum + item.price, 0)
    // console.log(totalPrice);

    const handleCheckout = () => {
        setAdCards([])
        toast.success("Checkout successful")
    }

    const handleRemove = (item) => {
        // console.log(item)
        toast.success("Remove Successful")

        const filterArray = adCards.filter(c => c.id !== item.id)
        // console.log(filterArray);
        setAdCards(filterArray);
    }

    return (
        <div className='max-w-6xl mx-auto p-5 mt-8'>
            <h2 className='text-2xl font-bold mb-5'>Your Cart</h2>

            {adCards.length === 0 ? <p className='text-2xl font-bold text-center p-4 mt-4'>Your Card Is Empty</p> :
            <div className='space-y-4'>
              {
                adCards.map(item => <div key={item.id}>
                    <div className='flex justify-between items-center bg-gray-100 rounded-lg p-4'>
                        <div className='flex items-center gap-4'>
                      <div className='p-4 bg-white border border-gray-200 rounded-full text-3xl'>
                        {iconMap[item.icon] || <FaFileAlt />}
                      </div>
                      <div>
                        <h2 className='text-xl font-bold'>{item.name}</h2>
                        <p className='text-gray-500'>${item.price}</p>
                      </div>
                        </div>

                        <div onClick={() => handleRemove(item)} className='text-red-600 font-semibold'>Remove</div>
                    </div>
                </div>)
            }

            <div className='flex justify-between p-4 mt-4 text-2xl'>
                <div>Total</div>
                <div>${totalPrice}</div>
            </div>

            <button onClick={handleCheckout} className='btn btn-primary text-white w-full text-2xl mt-4 py-6 rounded-full'>Proceed to Checkout</button>
          </div> 
            }

          
        </div>
    );
};

export default AdCard;