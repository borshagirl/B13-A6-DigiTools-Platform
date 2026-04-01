
import React, { use } from 'react';
import Card from '../ProductCard/Card';



const ProductsCards = ({dataPromise, adCards, setAdCards}) => {
    const productsCards = use(dataPromise)
    // console.log(productsCard);


    return (
        <div className='w-6xl mx-auto mb-10'>

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 
            mt-10 gap-5'>
                {
                    productsCards.map((product) => 
                     <Card key={product.id} 
                     product={product}
                     adCards={adCards} setAdCards={setAdCards}></Card>
                    )}
            </div>
        </div>
    );
};

export default ProductsCards;