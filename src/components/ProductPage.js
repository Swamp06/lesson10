import React from 'react'
import { useParams } from 'react-router-dom'
import { phoneCards } from '../data';

export default function ProductPage() {
    const {id} = useParams()
    const phone = phoneCards.find(elem => {
        return elem.id == id
    })
    console.log(phone);
    
  return (
    <div className='card'>
      <div className='card_top'>
        <img src={phone.image}/>
      </div>
      <div className='card_bottom'>
        <h2>{phone.name}</h2>
        <p>{phone.price}₽</p>
      </div>
    </div>
  )
}
