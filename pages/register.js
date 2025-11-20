// pages/register.js
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Register() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Patient');
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, full_name: name, role })
    });
    const data = await res.json();
    if (res.ok) {
      router.push('/login');
    } else {
      alert(data.error || 'Registration failed');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="w-full max-w-md p-6 bg-white rounded shadow">
        <h2 className="text-2xl mb-4">Register</h2>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" className="w-full p-2 border rounded mb-3" />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded mb-3" />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border rounded mb-3" />
        <select value={role} onChange={e => setRole(e.target.value)} className="w-full p-2 border rounded mb-3">
          <option>Patient</option>
          <option>Doctor</option>
          <option>Staff</option>
          <option>Admin</option>
        </select>
        <button className="w-full p-2 bg-green-600 text-white rounded">Register</button>
      </form>
    </div>
  );
}
