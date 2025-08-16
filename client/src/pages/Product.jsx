import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

export default function Product() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    useEffect(() => { axios.get(`/api/products/${id}`).then(r => setProduct(r.data)).catch(() => { }) }, [id])
    if (!product) return <div>Loading...</div>
    return (
        <div className="container">
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <p>${product.price}</p>
        </div>
    )
}
