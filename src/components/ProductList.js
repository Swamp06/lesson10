import React from 'react'
import ProductCard from './ProductCard'
import { phoneCards } from '../data'

export default function ProductList({addToCart}) {
  return (
    <div className='product_list'>
        <h1>Товары</h1>
        <div className='product_cards'>
          {
            phoneCards.map(elem =>{
              return(
                <ProductCard key={elem.id} elem={elem} addToCart={addToCart}/>
              )
            })
          }
        </div>
    </div>
  )
}
