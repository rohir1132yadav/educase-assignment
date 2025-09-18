import React from 'react'
import { useNavigate } from 'react-router-dom'

function Signup() {
  const navigate = useNavigate()
  return (
    <div className="mx-auto max-w-sm p-6">
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
        <h1 className="text-2xl font-bold">Create your PopX account</h1>
        <form className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-semibold text-violet-700">Full Name</label>
            <input className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm" type="text" placeholder="Marry Doe"/>
          </div>
          <div>
            <label className="text-sm font-semibold text-violet-700">Phone number</label>
            <input className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm" type="text" placeholder="Marry Doe"/>
          </div>
          <div>
            <label className="text-sm font-semibold text-violet-700">Email address</label>
            <input className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm" type="email" placeholder="Marry Doe"/>
          </div>
          <div>
            <label className="text-sm font-semibold text-violet-700">Password</label>
            <input className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm" type="password" placeholder="Marry Doe"/>
          </div>
          <div>
            <label className="text-sm font-semibold text-violet-700">Company name</label>
            <input className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm" type="text" placeholder="Marry Doe"/>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700">Are you an Agency?</p>
            <div className="mt-2 flex items-center gap-6 text-sm">
              <label className="flex items-center gap-2"><input type="radio" name="agency" defaultChecked/> Yes</label>
              <label className="flex items-center gap-2"><input type="radio" name="agency"/> No</label>
            </div>
          </div>
          <button type="button" onClick={() => navigate('/profile')} className="w-full rounded-md bg-violet-600 px-4 py-3 font-semibold text-white">Create Account</button>
        </form>
      </div>
    </div>
  )
}

export default Signup
