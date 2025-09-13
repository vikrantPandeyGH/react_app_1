import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { change } from '../reducers/ProductSlice'
import { nanoid } from 'nanoid'
const Form = () => {
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [image, setImage] = useState('')
    const [stock, setStock] = useState('')
    const dispatch = useDispatch()
    const arr = useSelector(function(state){
        return state.redProd.value
  })

    const handleSubmit = (e) => {
        e.preventDefault(); 
        
        // console.log(arr)
        const obj = { name, price:Number(price), image, stock:Number(stock) ,id:nanoid()};
        const temp = [...arr]
        temp.push(obj)
        dispatch(change(temp))
        setName('')
        setPrice('')
        setImage('')
        setStock('')
    }

    return (
        <div id='form'>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Stock"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default Form
