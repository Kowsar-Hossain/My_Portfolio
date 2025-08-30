import { useState } from 'react'
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [ok, setOk] = useState('')

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = async e => {
    e.preventDefault()
    setOk('')
    const res = await fetch(`${API}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (data.ok) setOk('Thanks! I will get back to you.')
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Contact</h2>
        <form onSubmit={submit}>
          <div className="form-row"><input className="input" name="name" placeholder="Your name" onChange={handle} required/></div>
          <div className="form-row"><input className="input" name="email" type="email" placeholder="Your email" onChange={handle} required/></div>
          <div className="form-row"><textarea className="textarea" name="message" placeholder="Message" onChange={handle} required></textarea></div>
          <button className="btn" type="submit">Send</button>
          {ok && <p style={{marginTop:10}}>{ok}</p>}
        </form>
      </div>
    </div>
  )
}
