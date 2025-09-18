import React from 'react'

function Profile() {
  return (
    <div className="mx-auto max-w-sm p-6">
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
        <h2 className="text-lg font-semibold text-gray-700">Account Settings</h2>
        <div className="mt-4 rounded-md bg-white p-4">
          <div className="flex items-center gap-3">
            <img className="h-12 w-12 rounded-full object-cover" src="https://i.pravatar.cc/100?img=5" alt="profile pic"/>
            <div>
              <div className="font-semibold">Marry Doe</div>
              <div className="text-sm text-gray-600">Marry@gmail.com</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Profile
