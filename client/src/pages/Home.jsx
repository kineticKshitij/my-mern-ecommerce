import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function Home() {
    const [products, setProducts] = useState([])
    const [bugs, setBugs] = useState([])
    useEffect(() => { axios.get('/api/products').then(r => setProducts(r.data)).catch(() => { }) }, [])
    useEffect(() => { axios.get('/api/bugs/public').then(r => setBugs(r.data)).catch(() => { }) }, [])
    return (
        <div className="container">
            <h1>Products</h1>
            <div className="grid">
                {products.map(p => (
                    <div key={p._id} className="card">
                        <h3>{p.name}</h3>
                        <p>{p.description}</p>
                        <p>${p.price}</p>
                        <Link to={`/product/${p._id}`}>View</Link>
                    </div>
                ))}
            </div>

            <section style={{ marginTop: 30 }}>
                <h2>Found Bugs</h2>
                {bugs.length === 0 && <p>No public bugs reported yet.</p>}
                <div>
                    {bugs.map(b => (
                        <div key={b._id} style={{ border: '1px solid #eee', padding: 8, marginBottom: 8 }}>
                            <strong>{b.title}</strong>
                            <div style={{ fontSize: 12, color: '#666' }}>{new Date(b.createdAt).toLocaleString()}</div>
                            <div>{b.description}</div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
