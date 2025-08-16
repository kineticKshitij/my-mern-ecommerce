import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Vulnerabilities from './pages/Vulnerabilities'
import Login from './pages/Login'
import Register from './pages/Register'
import Header from './components/Header'

export default function App() {
    return (
        <div>
            <Header />
            <main>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/product/:id' element={<Product />} />
                    <Route path='/cart' element={<Cart />} />
                    <Route path='/vulns' element={<Vulnerabilities />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/register' element={<Register />} />
                </Routes>
            </main>
        </div>
    )
}
