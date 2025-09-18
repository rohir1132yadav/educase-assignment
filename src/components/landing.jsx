import React from 'react'
import { Link } from 'react-router-dom'

function Landing() {
  return (
    <div className="mx-auto max-w-sm p-6">
      <div className="h-[520px] rounded-xl border border-gray-200 bg-gray-50 p-6">
        <div className="mt-40">
          <h1 className="text-2xl font-bold">Welcome to PopX</h1>
          <p className="mt-2 text-sm text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
          <div className="mt-6 space-y-3">
            <Link to="/signup" className="block rounded-md bg-violet-600 px-4 py-3 text-center text-white">Create Account</Link>
            <Link to="/login" className="block rounded-md bg-violet-200 px-4 py-3 text-center text-violet-900">Already Registered? Login</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing
