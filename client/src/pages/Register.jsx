import React, { useState } from 'react'
import api from '../api'
import { useNavigate } from 'react-router-dom'

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '' })
    const [err, setErr] = useState('')
    const navigate = useNavigate()

    const submit = async e => {
        e.preventDefault()
        try {
            const res = await api.post('/auth/register', form)
            const { token, user } = res.data
            localStorage.setItem('token', token)
            localStorage.setItem('user', JSON.stringify(user))
            window.dispatchEvent(new Event('authChange'))
            navigate('/')
        } catch (e) { setErr(e?.response?.data?.message || 'Register failed') }
    }

    return (
        <div className="container">
            <h1>Register</h1>
            <form onSubmit={submit} className="auth-form">
                <label>Name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></label>
                <label>Email<input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></label>
                <label>Password<input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required /></label>
                <button type="submit">Register</button>
                {err && <div style={{ color: 'red', marginTop: 8 }}>{err}</div>}
            </form>
        </div>
    )
}
