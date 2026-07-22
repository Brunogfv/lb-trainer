import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/sidebar/Sidebar'
import { useAuthStore } from '@/stores/authStore'
import { Avatar } from '@/components/shared/Avatar'
import { Bell } from 'lucide-react'

export function DashboardLayout() {
  const user = useAuthStore((state) => state.user)

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />

      <div className="ml-64">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-3">
            <div />
            <div className="flex items-center gap-4">
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <Bell className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-700">
                  {user?.name}
                </span>
                <Avatar
                  name={user?.name || 'User'}
                  avatarUrl={user?.avatarUrl}
                  size="sm"
                />
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
