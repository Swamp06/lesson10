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

    return(
        <>
        <h1>Добавление товара</h1>
        <div>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Заголовок"/>
            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Описание"/>
            <input type="file"  onChange={(e) => setPoster(e.target.files)} placeholder="Загрузите постер"/>
            <input type="text" value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Жанр"/>
            <input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Год выхода"/>
            <input type="number" value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="Айди"/>
            <button onClick={() => handleAddProduct()}>Добавить</button>
        </div>
        

        </>
    )
}