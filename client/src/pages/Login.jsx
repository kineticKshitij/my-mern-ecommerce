import React, { useState } from 'react'
import api from '../api'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' })
    const [err, setErr] = useState('')
    const navigate = useNavigate()

    const submit = async e => {
        e.preventDefault()
        try {
            const res = await api.post('/auth/login', form)
            const { token, user } = res.data
            localStorage.setItem('token', token)
            localStorage.setItem('user', JSON.stringify(user))
            setErr('')
            // notify other components
            window.dispatchEvent(new Event('authChange'))
            navigate('/')
        } catch (e) { setErr(e?.response?.data?.message || 'Login failed') }
    }

    return (
        <div className="container">
            <h1>Login</h1>
            <form onSubmit={submit} className="auth-form">
                <label>Email<input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></label>
                <label>Password<input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required /></label>
                <button type="submit">Login</button>
                <div style={{ marginTop: 8 }}>No account? <a href="/register">Register</a></div>
                {err && <div style={{ color: 'red', marginTop: 8 }}>{err}</div>}
            </form>
        </div>
    )
}
