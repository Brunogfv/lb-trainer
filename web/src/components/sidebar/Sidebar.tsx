import { NavLink } from 'react-router-dom'
import { cn } from '@/utils/cn'
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  Activity,
  TrendingUp,
  DollarSign,
  Bot,
  Settings,
  LogOut,
} from 'lucide-react'
import { useLogout } from '@/hooks/useAuth'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Alunos', href: '/clients', icon: Users },
  { name: 'Treinos', href: '/workouts', icon: Dumbbell },
  { name: 'Exercícios', href: '/exercises', icon: Activity },
  { name: 'Evolução', href: '/progress', icon: TrendingUp },
  { name: 'Financeiro', href: '/billing', icon: DollarSign },
  { name: 'Assistente IA', href: '/chatbot', icon: Bot },
  { name: 'Configurações', href: '/settings', icon: Settings },
]

export function Sidebar() {
  const logout = useLogout()

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-primary-500 flex flex-col z-40">
      <div className="p-6">
        <h1 className="text-xl font-bold text-white">
          LB <span className="text-accent-500">Trainer</span>
        </h1>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'sidebar-link',
                isActive && 'active'
              )
            }
          >
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-white/10">
        <button
          onClick={() => logout()}
          className="sidebar-link w-full"
        >
          <LogOut className="h-5 w-5" />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  )
}
