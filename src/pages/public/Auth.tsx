import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useEstate } from '../../context/EstateContext'
import { home } from '../../lib/format'
export default function Auth() {
  const [up, setUp] = useState(false)
  const [error, setError] = useState('')
  const { login, signup } = useEstate()
  const nav = useNavigate()
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const u = up ? signup(f.name, f.email, f.password) : login(f.email, f.password)
    if (u) nav(home[u.role])
    else setError(up ? 'This email already has an account. Sign in instead.' : 'Email or password does not match.')
  }
  return (
    <div className="grid min-h-screen place-items-center p-4">
      <div className="w-full max-w-sm rounded-xl border bg-white p-6 shadow-lg">
        <Link to="/">
          <img src="/logo.png" alt="EstateBD" className="mx-auto h-28 [.dark_&]:hidden" />
          <img src="/logo-light.png" alt="EstateBD logo" className="mx-auto hidden h-28 [.dark_&]:block" />
        </Link>
        <div className="my-4 grid grid-cols-2 border-b">
          {[false, true].map((v) => (
            <button
              key={String(v)}
              onClick={() => {
                setUp(v)
                setError('')
              }}
              className={`py-2 font-semibold ${up === v ? 'border-b-2 border-growth text-brand' : 'text-slate-500'}`}
            >
              {v ? 'Sign up' : 'Sign in'}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-3">
          {up && <input name="name" required placeholder="Full name" className="field" />}
          <input name="email" type="email" required placeholder="Email" className="field" />
          <input name="password" type="password" required minLength={6} placeholder="Password" className="field" />
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
          <button className="btn w-full">{up ? 'Create client account' : 'Sign in'}</button>
        </form>
        <p className="mt-3 text-center text-sm text-slate-500">Demo: client@estatebd.com / demo123</p>
      </div>
    </div>
  )
}
