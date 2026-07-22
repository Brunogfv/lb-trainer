import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-500">
      <div className="w-full max-w-md px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            LB <span className="text-accent-500">Trainer</span>
          </h1>
          <p className="text-gray-400 mt-2">Sistema de Gestão para Personal Trainers</p>
        </div>
        <div className="bg-white rounded-xl shadow-xl p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
