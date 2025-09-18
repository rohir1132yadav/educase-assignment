import React from 'react'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-sm p-6">
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
        <h1 className="text-2xl font-bold">Signin to your PopX account</h1>
        <p className="mt-2 text-sm text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

        <form className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-semibold text-violet-700">Email Address</label>
            <input className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm" type="email" placeholder="Enter email address"/>
          </div>
          <div>
            <label className="text-sm font-semibold text-violet-700">Password</label>
            <input className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm" type="password" placeholder="Enter password"/>
          </div>
          <button type="button" onClick={() => navigate('/profile')} className="w-full rounded-md bg-gray-300 px-4 py-3 font-semibold text-white">Login</button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
