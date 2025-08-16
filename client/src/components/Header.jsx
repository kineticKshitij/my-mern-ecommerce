import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

export default function Header() {
    const [user, setUser] = useState(null)
    const navigate = useNavigate()
    const location = useLocation()
    useEffect(() => {
        const read = () => {
            const u = localStorage.getItem('user')
            if (u) setUser(JSON.parse(u)); else setUser(null)
        }
        read()
        const onStorage = () => read()
        const onAuth = () => read()
        window.addEventListener('storage', onStorage)
        window.addEventListener('authChange', onAuth)
        return () => { window.removeEventListener('storage', onStorage); window.removeEventListener('authChange', onAuth) }
    }, [location])

    const logout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
        window.dispatchEvent(new Event('authChange'))
        navigate('/')
    }

    return (
        <header className="header">
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                    <Link to='/' className="brand">MERN Shop</Link>
                    <nav style={{ display: 'inline-block', marginLeft: 12 }}>
                        <Link to='/vulns' style={{ marginRight: 12 }}>Vulnerabilities</Link>
                        <Link to='/cart'>Cart</Link>
                    </nav>
                </div>
                <div>
                    {user ? (
                        <>
                            <span style={{ color: '#ddd', marginRight: 12 }}>Hi, {user.name}</span>
                            <button onClick={logout}>Logout</button>
                        </>
                    ) : (
                        <Link to='/login'>Login</Link>
                    )}
                </div>
            </div>
        </header>
    )
}
