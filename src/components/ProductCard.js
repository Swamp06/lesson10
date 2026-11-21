import React from 'react'
import { Link } from 'react-router-dom'
export default function ProductCard({elem}) {
  return (
    
    <Link to={`/product/${elem.id}`}>
      <div className='card'>
        <div className='card_top'>
          <img src={elem.image}/>
        </div>
        <div className='card_bottom'>
          <h2>{elem.name}</h2>
          <p>{elem.price}₽</p>
        </div>
    </div>
    </Link>
  )
}
