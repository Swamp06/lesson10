import React from 'react'

export default function ProductCard({ elem, addToCart }) {
    // Проверка, есть ли картинка, иначе ставим заглушку
    const imageUrl = elem.poster 
        ? `http://localhost:5000/${elem.poster}` // Убедись, что путь совпадает с настройками бэкенда
        : 'https://via.placeholder.com/300x200?text=No+Image';

    return (
        <div className='card-item'>
            <div className='card-image-wrapper'>
                <img src={imageUrl} alt={elem.title} />
            </div>
            
            <div className='card-content'>
                <h3>{elem.title}</h3>
                <p className='card-genre'>{elem.genre}</p>
                <p className='card-year'>{elem.year}</p>
                
                <button onClick={() => addToCart(elem)}>
                    В КОРЗИНУ
                </button>
            </div>
        </div>
    )
}