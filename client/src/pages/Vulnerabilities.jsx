import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Vulnerabilities() {
    const [list, setList] = useState([])
    const [form, setForm] = useState({ title: '', description: '', proof: '', reporterEmail: '', severity: 'low' })
    const [status, setStatus] = useState('')

    const load = () => api.get('/bugs/public').then(r => setList(r.data)).catch(() => { })
    useEffect(() => { load() }, [])

    const submit = async e => {
        e.preventDefault();
        setStatus('Submitting...')
        try {
            await api.post('/bugs', form)
            setStatus('Submitted — thank you')
            setForm({ title: '', description: '', proof: '', reporterEmail: '', severity: 'low' })
            load()
        } catch (err) { setStatus('Failed to submit') }
    }

    return (
        <div className="container">
            <h1>Vulnerabilities / Bug Bounty Playground</h1>
            <p>Submit a bug report (this is a demo environment). Public reports will appear below.</p>
            <div className="vuln-grid">
                <form className="vuln-form" onSubmit={submit}>
                    <label>Title<input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></label>
                    <label>Description<textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></label>
                    <label>Proof<textarea value={form.proof} onChange={e => setForm({ ...form, proof: e.target.value })} /></label>
                    <label>Your Email<input value={form.reporterEmail} onChange={e => setForm({ ...form, reporterEmail: e.target.value })} /></label>
                    <label>Severity<select value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}><option>low</option><option>medium</option><option>high</option></select></label>
                    <button type="submit">Submit Bug</button>
                    <div className="status">{status}</div>
                </form>
                <div>
                    <h2>Found Bugs (public)</h2>
                    <div className="bug-list">
                        {list.map(b => (
                            <div className="bug" key={b._id}>
                                <strong>{b.title}</strong>
                                <div className="meta">{b.severity} — {new Date(b.createdAt).toLocaleString()}</div>
                                <div className="desc">{b.description}</div>
                                <div className="proof"><pre>{b.proof}</pre></div>
                            </div>
                        ))}
                        {list.length === 0 && <p>No public bugs yet.</p>}
                    </div>
                </div>
            </div>
        </div>
    )
}
