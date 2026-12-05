import React from 'react'
import { useState } from "react";

export default function AddProduct(){
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [poster, setPoster] = useState("")
    console.log(poster);
    
    const [genre, setGenre] = useState("")
    const [year, setYear] = useState("")
    const [userId, setUserId] = useState("")

    const handleAddProduct = async () =>{
        if ( !title || !poster || !description || !genre || !year || !userId) {
            alert("Заполните все данные")
            return
            
        }

        const data = {
            title,
            description,
            poster,
            genre,
            year,
            userId
        }

        try {
            const response = await fetch("http://localhost:5000/api/movies/addmovie", {
                method: "POST",
                headers: {
                    'Content-Type': "application/json"
                },
                body: JSON.stringify(data),
                files: poster
            })
            const result = await response.json()
            if (!response.ok) {
                throw new Error("Ошибка при добавлении товара: " + result.message)
            }
            alert("Товар успешно добавлен")
        } catch (error) {
            
        }
    }

    // ... внутри return
return (
    <div className="add-form-container"> {/* Новый класс */}
        <h1>Добавление товара</h1>
        
        <div>
            <label>Заголовок</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Заголовок"/>
        </div>
        
        <div>
            <label>Описание</label>
            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Описание"/>
        </div>

        <div>
            <label>Постер</label>
            <input type="file" onChange={(e) => setPoster(e.target.files[0])} /> 
            {/* Замени e.target.files на e.target.files[0], если бэкенд ждет один файл */}
        </div>

        <div>
            <label>Жанр</label>
            <input type="text" value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Жанр"/>
        </div>

        <div>
            <label>Год</label>
            <input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Год выхода"/>
        </div>

        <div>
            <label>ID Пользователя</label>
            <input type="number" value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="Айди"/>
        </div>

        <button onClick={() => handleAddProduct()}>Добавить</button>
    </div>
)
}